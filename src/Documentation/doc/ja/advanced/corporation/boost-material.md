# ブーストマテリアル

## 事業部の生産倍率

業界ごとに、ブーストマテリアルの係数の組み合わせは異なります。例えば次のとおりです:

- Agriculture:
  - AI Cores: 0.3
  - Hardware: 0.2
  - Real Estate: 0.72
  - Robots: 0.3
- Chemical:
  - AI Cores: 0.2
  - Hardware: 0.2
  - Real Estate: 0.25
  - Robots: 0.25
- Tobacco:
  - AI Cores: 0.15
  - Hardware: 0.15
  - Real Estate: 0.15
  - Robots: 0.25

事業部の生産倍率は、PRODUCTION 状態での [事業部の原材料生産量](./division-raw-production.md) の計算に使われます。これは各倉庫の `cityMult` の合計で、`cityMult` はブーストマテリアルの数量と係数を組み合わせて計算されます。

この倍率は `Division.ts` の `this.productionMult` です。

```typescript
calculateProductionFactors(): void {
  let multSum = 0;
  for (const warehouse of getRecordValues(this.warehouses)) {
    const materials = warehouse.materials;

    const cityMult =
      Math.pow(0.002 * materials["Real Estate"].stored + 1, this.realEstateFactor) *
      Math.pow(0.002 * materials.Hardware.stored + 1, this.hardwareFactor) *
      Math.pow(0.002 * materials.Robots.stored + 1, this.robotFactor) *
      Math.pow(0.002 * materials["AI Cores"].stored + 1, this.aiCoreFactor);
    multSum += Math.pow(cityMult, 0.73);
  }

  multSum < 1 ? (this.productionMult = 1) : (this.productionMult = multSum);
}
```

これが、6つすべての都市に拡大しなければならない理由です。都市が増えるほど `this.productionMult` が高くなり → 原材料の生産量が増え → 生産されるマテリアル/製品が増え → 都市あたりの利益が増え → 合計利益が増えます。

6つの都市に拡大すると、`this.productionMult` は6倍になります。都市も6つあるので、実質的には生産量が36倍になります。これは厳密には正しくありません。各都市の原材料生産量の値に影響する要素はほかにもあるからです。しかし、x36 は、特に初期のラウンドにおける効果のおおよその見積もりとして考えられます。これらのラウンドでは、事業部の生産倍率が最も重要です。

## 最適化

`this.productionMult` を上げるには、ブーストマテリアルを購入する必要があります。問題は、倉庫の保管スペースに特定の制約がある場合に、各マテリアルをどれだけ購入すべきかです。

各ブーストマテリアルには、係数(ソースコードでは "factor")と基本サイズ(倉庫で1単位が占めるサイズ)があります。

次のように定義します:

- 係数(4つ): ${c_{1}}$、${c_{2}}$、${c_{3}}$、${c_{4}}$
- 基本サイズ(4つ): ${s_{1}}$、${s_{2}}$、${s_{3}}$、${s_{4}}$
- 各ブーストマテリアルの数量: x、y、z、w

すべての都市で倉庫の構成が同じであると仮定すると、事業部の生産倍率は次のとおりです:

$$
F(x,y,z,w) = \sum_{i = 1}^{6}\left( (1 + 0.002\ast x)^{c_{1}}\ast(1 + 0.002\ast y)^{c_{2}}{\ast(1 + 0.002\ast z)}^{c_{3}}{\ast(1 + 0.002\ast w)}^{c_{4}} \right)^{0.73}
$$

上記の関数の最大値を求めるために、次の関数の最大値を求めることができます:

$$
F(x,y,z,w) = (1 + 0.002\ast x)^{c_{1}}\ast(1 + 0.002\ast y)^{c_{2}}{\ast(1 + 0.002\ast z)}^{c_{3}}{\ast(1 + 0.002\ast w)}^{c_{4}}
$$

制約関数(S は保管スペース):

$$
G(x,y,z,w) = s_{1}\ast x + s_{2}\ast y + s_{3}\ast z + s_{4}\ast w = S
$$

問題: 制約 $G(x,y,z,w)$ のもとで、$F(x,y,z,w)$ の最大値を求めよ。

## 解法

### ラグランジュの未定乗数法

免責事項: これは Discord 上の \@Jesus と \@yichizhng の議論に基づいています。すべての功績は彼らにあります。

[ラグランジュの未定乗数法](https://en.wikipedia.org/wiki/Lagrange_multiplier) を使うと、次の連立方程式が得られます:

$$
\begin{cases} \frac{\partial F}{\partial x} &= \lambda\frac{\partial G}{\partial x} \newline \frac{\partial F}{\partial y} &= \lambda\frac{\partial G}{\partial y} \newline \frac{\partial F}{\partial z} &= \lambda\frac{\partial G}{\partial z} \newline \frac{\partial F}{\partial w} &= \lambda\frac{\partial G}{\partial w} \newline G(x,y,z,w) &= S\end{cases}
$$

この連立方程式を解くには、次の2つの方法があります:

- [Ceres Solver](./miscellany.md) で連立方程式を解く。
- 基本的な微分積分と代数で地道に解く。これは精度と性能の両面で最適な方法なので、こちらに注力します。以下の項で、この解の証明を示します。

$$
x\ast s_{1} = \frac{S - 500\ast\left( \frac{s_{1}}{c_{1}}\ast\left( c_{2} + c_{3} + c_{4} \right) - \left( s_{2} + s_{3} + s_{4} \right) \right)}{\frac{c_{1} + c_{2} + c_{3} + c_{4}}{c_{1}}}
$$

$$
y\ast s_{2} = \frac{S - 500\ast\left( \frac{s_{2}}{c_{2}}\ast\left( c_{1} + c_{3} + c_{4} \right) - \left( s_{1} + s_{3} + s_{4} \right) \right)}{\frac{c_{1} + c_{2} + c_{3} + c_{4}}{c_{2}}}
$$

$$
z\ast s_{3} = \frac{S - 500\ast\left( \frac{s_{3}}{c_{3}}\ast\left( c_{1} + c_{2} + c_{4} \right) - \left( s_{1} + s_{2} + s_{4} \right) \right)}{\frac{c_{1} + c_{2} + c_{3} + c_{4}}{c_{3}}}
$$

$$
w\ast s_{4} = \frac{S - 500\ast\left( \frac{s_{4}}{c_{4}}\ast\left( c_{1} + c_{2} + c_{3} \right) - \left( s_{1} + s_{2} + s_{3} \right) \right)}{\frac{c_{1} + c_{2} + c_{3} + c_{4}}{c_{4}}}
$$

## 証明

定義: $k = 0.002$

$$
\begin{cases}\frac{\partial F}{\partial x} = \left( k\ast c_{1}\ast(1 + k\ast x)^{c_{1} - 1} \right)\ast(1 + k\ast y)^{c_{2}}\ast(1 + k\ast z)^{c_{3}}\ast(1 + k\ast w)^{c_{4}} = \lambda\ast s_{1} \newline \frac{\partial F}{\partial y} = (1 + k\ast x)^{c_{1}}\ast\left( k\ast c_{2}\ast(1 + k\ast y)^{c_{2} - 1} \right)\ast(1 + k\ast z)^{c_{3}}\ast(1 + k\ast w)^{c_{4}} = \lambda\ast s_{2} \end{cases}
$$

≡

$$
k\ast c_{1}\ast(1 + k\ast x)^{- 1}\ast s_{2} = k\ast c_{2}\ast(1 + k\ast y)^{- 1}\ast s_{1}
$$

≡

$$
c_{1}\ast s_{2}\ast(1 + k\ast y) = c_{2}\ast s_{1}\ast(1 + k\ast x)
$$

≡

$$
1 + k\ast y = \frac{c_{2}\ast s_{1}}{c_{1}\ast s_{2}}\ast(1 + k\ast x)
$$

≡

$$
y = \frac{c_{2}\ast s_{1} + k\ast x\ast c_{2}\ast s_{1} - c_{1}\ast s_{2}}{k\ast c_{1}\ast s_{2}}
$$

≡

$$
y\ast s_{2} = \frac{c_{2}\ast s_{1}\ast s_{2} + k\ast x\ast c_{2}\ast s_{1}\ast s_{2} - c_{1}\ast s_{2}\ast s_{2}}{k\ast c_{1}\ast s_{2}}
$$

≡

$$
y\ast s_{2} = \frac{c_{2}\ast s_{1}}{k\ast c_{1}} + \frac{x\ast c_{2}\ast s_{1}}{c_{1}} - \frac{s_{2}}{k}
$$

≡

$$
y\ast s_{2} = \frac{c_{2}}{c_{1}}\ast x\ast s_{1} + \frac{1}{k}\ast\frac{c_{2}\ast s_{1} - c_{1}\ast s_{2}}{c_{1}}
$$

≡

$$
y\ast s_{2} = \frac{c_{2}}{c_{1}}\ast x\ast s_{1} + 500\ast\frac{c_{2}\ast s_{1} - c_{1}\ast s_{2}}{c_{1}}
$$

上記の手順を繰り返すと、次が得られます:

$$
z\ast s_{3} = \frac{c_{3}}{c_{1}}\ast x\ast s_{1} + 500\ast\frac{c_{3}\ast s_{1} - c_{1}\ast s_{3}}{c_{1}}
$$

$$
w\ast s_{4} = \frac{c_{4}}{c_{1}}\ast x\ast s_{1} + 500\ast\frac{c_{4}\ast s_{1} - c_{1}\ast s_{4}}{c_{1}}
$$

制約関数に代入すると:

$$
x\ast s_{1} + y\ast s_{2} + z\ast s_{3} + w\ast s_{4} = S
$$

≡

$$
x\ast s_{1} + \frac{c_{2}}{c_{1}}\ast x\ast s_{1} + 500\ast\frac{c_{2}\ast s_{1} - c_{1}\ast s_{2}}{c_{1}} + \frac{c_{3}}{c_{1}}\ast x\ast s_{1} + 500\ast\frac{c_{3}\ast s_{1} - c_{1}\ast s_{3}}{c_{1}} + \frac{c_{4}}{c_{1}}\ast x\ast s_{1} + 500\ast\frac{c_{4}\ast s_{1} - c_{1}\ast s_{4}}{c_{1}} = S
$$

≡

$$
\frac{x\ast s_{1}\ast\left( c_{1} + c_{2} + c_{3} + c_{4} \right)}{c_{1}} + \frac{500}{c_{1}}\ast\left( c_{2}\ast s_{1} - c_{1}\ast s_{2} + c_{3}\ast s_{1} - c_{1}\ast s_{3} + c_{4}\ast s_{1} - c_{1}\ast s_{4} \right) = S
$$

≡

$$
\frac{x\ast s_{1}\ast\left( c_{1} + c_{2} + c_{3} + c_{4} \right)}{c_{1}} + \frac{500}{c_{1}}\ast\left( s_{1}\ast\left( c_{2} + c_{3} + c_{4}\  \right) - c_{1}\ast\left( s_{2} + s_{3} + s_{4} \right) \right) = S
$$

≡

$$
x\ast s_{1}\ast\frac{c_{1} + c_{2} + c_{3} + c_{4}}{c_{1}} + \frac{500}{c_{1}}\ast\left( s_{1}\ast\left( c_{2} + c_{3} + c_{4}\  \right) - c_{1}\ast\left( s_{2} + s_{3} + s_{4} \right) \right) = S
$$

≡

$$
x\ast s_{1} = \frac{S - 500\ast\left( \frac{s_{1}}{c_{1}}\ast\left( c_{2} + c_{3} + c_{4} \right) - \left( s_{2} + s_{3} + s_{4} \right) \right)}{\frac{c_{1} + c_{2} + c_{3} + c_{4}}{c_{1}}}
$$

y, z, w についても同じ手順を行えます。

## 保管スペースが少ない場合の処理

保管スペース S が小さい場合、変数(x, y, z, w)のいずれかが負になることがあります。その場合は、負になった変数を取り除き、上記の手順をやり直します。この解法を実装する際は、再帰関数を使ってこれらのケースを処理できます。
