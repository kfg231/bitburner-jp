/**
 * Babel plugin for localization. Runs on the raw JSX before preset-react.
 *
 *   <p>Buy {name} for <Money /></p>
 *     -> <p><__i18n.T k={"Buy {0} for {1}"} v={[name, <Money />]} /></p>
 *
 * The same visitor is used to extract the English strings (option `collect`),
 * so extracted keys always match runtime keys. `__i18n` is a global defined in src/i18n.
 */
const SKIP_FILES = /[\\/](DevMenu|ThirdParty|i18n)[\\/]|Apr1\.tsx$|asciiArt\.ts$/;

// JSX attributes that only ever hold display text.
const ATTRS = new Set([
  "title",
  "label",
  "placeholder",
  "helperText",
  "tooltip",
  "tooltipTitle",
  "text",
  "primary",
  "secondary",
  "aria-label",
  "confirmationText",
  "buttonText",
]);
// `{x.description}` and friends are translated at the render site.
const DISPLAY_MEMBERS = new Set([
  "description",
  "desc",
  "Description",
  "info",
  "tooltip",
  "tooltipText",
  "helpText",
  "flavorText",
  "effectDescription",
  "longDesc",
  "shortDesc",
]);
// Object properties whose strings are extracted into the catalog.
const DATA_KEYS = new Set([...DISPLAY_MEMBERS, "text", "title", "label", "help", "stats", "effects"]);
// Elements whose children must stay a plain string.
const STRING_ONLY = new Set(["option", "title", "text", "tspan", "textarea"]);

const hasWords = (s) => /[A-Za-z]{2,}/.test(s.replace(/\{\d+\}/g, ""));

module.exports = function i18nPlugin({ types: t }) {
  /** Turns a string-like expression into { key, values }, or null. */
  function flatten(node) {
    const parts = [];
    let sawString = false;
    (function walk(n) {
      if (t.isStringLiteral(n)) {
        sawString = true;
        parts.push(n.value);
      } else if (t.isTemplateLiteral(n)) {
        sawString = true;
        n.quasis.forEach((q, i) => {
          parts.push(q.value.cooked ?? q.value.raw);
          if (i < n.expressions.length) parts.push({ expr: n.expressions[i] });
        });
      } else if (t.isBinaryExpression(n, { operator: "+" })) {
        walk(n.left);
        walk(n.right);
      } else {
        parts.push({ expr: n });
      }
    })(node);
    if (!sawString) return null;
    const values = [];
    const key = parts.map((p) => (typeof p === "string" ? p : `{${values.push(p.expr) - 1}}`)).join("");
    return { key, values };
  }

  function visitorFor(collect, file) {
    const add = (key, values) => {
      const trimmed = key.replace(/^[ \t\r\n]+|[ \t\r\n]+$/g, "");
      if (!collect || !hasWords(trimmed)) return;
      const hint = (values || [])
        .map((v, i) => `{${i}}=${describe(v)}`)
        .join(", ")
        .slice(0, 160);
      collect(trimmed, hint, file);
    };

    function describe(n) {
      if (t.isJSXElement(n)) {
        const name = n.openingElement.name.name || n.openingElement.name.property?.name || "element";
        const text = n.children
          .filter((c) => t.isJSXText(c))
          .map((c) => c.value.trim())
          .join(" ")
          .slice(0, 30);
        return `<${name}>${text}`;
      }
      if (t.isIdentifier(n)) return n.name;
      if (t.isMemberExpression(n) && t.isIdentifier(n.property)) return n.property.name;
      if (t.isCallExpression(n)) return `${describe(n.callee)}()`;
      return "value";
    }

    const call = (method, args) =>
      t.callExpression(t.memberExpression(t.identifier("__i18n"), t.identifier(method)), args);

    /** Rewrites an expression shown to the user. Returns the replacement node. */
    function wrap(node) {
      if (t.isStringLiteral(node)) {
        if (!hasWords(node.value)) return node;
        add(node.value);
        return call("t", [node]);
      }
      if (t.isTemplateLiteral(node)) {
        const flat = flatten(node);
        if (!flat || !hasWords(flat.key)) return node;
        add(flat.key, flat.values);
        return call("f", [t.stringLiteral(flat.key), t.arrayExpression(flat.values)]);
      }
      if (t.isConditionalExpression(node)) {
        node.consequent = wrap(node.consequent);
        node.alternate = wrap(node.alternate);
        return node;
      }
      if (t.isLogicalExpression(node)) {
        node.right = wrap(node.right);
        if (node.operator !== "&&") node.left = wrap(node.left);
        return node;
      }
      const name = t.isIdentifier(node)
        ? node.name
        : (t.isMemberExpression(node) || t.isOptionalMemberExpression(node)) && t.isIdentifier(node.property)
        ? node.property.name
        : null;
      return name && DISPLAY_MEMBERS.has(name) ? call("t", [node]) : node;
    }

    function transformChildren(path) {
      const node = path.node;
      if (node.children.some((c) => t.isJSXSpreadChild(c))) return;
      for (const child of node.children) {
        if (t.isJSXExpressionContainer(child) && !t.isJSXEmptyExpression(child.expression)) {
          // Direct string literals are merged into the surrounding text below.
          if (!t.isStringLiteral(child.expression)) child.expression = wrap(child.expression);
        }
      }
      const children = t.react.buildChildren(node);
      const values = [];
      let literal = "";
      const key = children
        .map((c) => {
          if (t.isStringLiteral(c)) {
            literal += c.value;
            return c.value;
          }
          return `{${values.push(c) - 1}}`;
        })
        .join("");
      if (!hasWords(literal)) return;
      add(key, values);
      const tag = node.openingElement?.name?.name;
      const args = t.arrayExpression(values);
      if (tag && STRING_ONLY.has(tag)) {
        node.children = [t.jsxExpressionContainer(call("f", [t.stringLiteral(key), args]))];
        return;
      }
      const name = t.jsxMemberExpression(t.jsxIdentifier("__i18n"), t.jsxIdentifier("T"));
      const attrs = [t.jsxAttribute(t.jsxIdentifier("k"), t.jsxExpressionContainer(t.stringLiteral(key)))];
      if (values.length) attrs.push(t.jsxAttribute(t.jsxIdentifier("v"), t.jsxExpressionContainer(args)));
      node.children = [t.jsxElement(t.jsxOpeningElement(name, attrs, true), null, [], true)];
    }

    return {
      JSXElement: { exit: transformChildren },
      JSXFragment: { exit: transformChildren },
      // Labels passed as data and translated by the component that renders them (StatsRow, StatsTable, option tabs).
      ArrayExpression(path) {
        const first = path.node.elements[0];
        if (!collect || !file.endsWith(".tsx") || path.node.elements.length < 2) return;
        if (first && t.isStringLiteral(first) && /^[A-Z]/.test(first.value)) add(first.value);
      },
      JSXAttribute: {
        exit(path) {
          const { name, value } = path.node;
          const isRowName = name.name === "name" && path.parent.name?.name === "StatsRow";
          if ((isRowName || name.name === "tabName") && value && t.isStringLiteral(value)) add(value.value);
          if (!ATTRS.has(name.name) || !value) return;
          if (t.isStringLiteral(value)) {
            if (hasWords(value.value)) path.node.value = t.jsxExpressionContainer(wrap(t.stringLiteral(value.value)));
          } else if (t.isJSXExpressionContainer(value) && !t.isJSXEmptyExpression(value.expression)) {
            value.expression = wrap(value.expression);
          }
        },
      },
      ObjectProperty(path) {
        if (!collect) return;
        const k = path.node.key.name ?? path.node.key.value;
        if (k === "mult" && t.isStringLiteral(path.node.value)) add(path.node.value.value);
        if (!DATA_KEYS.has(k)) return;
        const flat = flatten(path.node.value);
        if (flat && /\s/.test(flat.key.trim())) add(flat.key, flat.values);
      },
      CallExpression(path) {
        if (!collect) return;
        const { callee, arguments: args } = path.node;
        const isDialog = t.isIdentifier(callee, { name: "dialogBoxCreate" });
        const isSnack =
          t.isMemberExpression(callee) && callee.object.name === "SnackbarEvents" && callee.property.name === "emit";
        if ((!isDialog && !isSnack) || !args[0]) return;
        const flat = flatten(args[0]);
        if (flat) add(flat.key, flat.values);
      },
    };
  }

  return {
    name: "bitburner-i18n",
    visitor: {
      Program(path, state) {
        const file = state.filename || "";
        if (SKIP_FILES.test(file)) return;
        path.traverse(visitorFor(state.opts.collect, file));
      },
    },
  };
};
