# オフィス

## 基本情報

社員のステータスは平均値として管理されます。平均値は6種類あります: `AvgEnergy`、`AvgMorale`、`AvgIntelligence`、`AvgCharisma`、`AvgCreativity`、`AvgEfficiency`。新しい社員を雇うたびに、これらの平均値は再計算されます。平均値は50から100までのランダムな数値によって変化します:

```typescript
this.avgMorale =
  (this.avgMorale * this.numEmployees + getRandomInt(averageStat, averageStat)) / (this.numEmployees + 1);
```

ジョブの割り当て:

- 各オフィスには `employeeJobs` と `employeeNextJobs` の2つのレコードがあります。`employeeJobs`(各ジョブの社員数)のデータは、`EmployeeProductionByJob`、`AvgEnergy`、`AvgMorale`、`TotalExperience` などのほかの関連データの計算に使われます。`setJobAssignment` を呼び出すと、そのパラメータが計算されて `employeeNextJobs` に設定されます。次のサイクルの START 状態で、`employeeNextJobs` のデータが `employeeJobs` にコピーされます。
- `setJobAssignment` の動作は、一見すると分かりにくいかもしれません。たとえば次のように呼び出したとします: `ns.corporation.setJobAssignment("Agriculture","Sector-12","Operations", 5)`
  - "Operations" の社員が5人いる場合、何もしません。
  - "Operations" の社員が7人いる場合、"Operations" の社員を5人に減らし、"Unassigned" の社員を2人にします。
  - "Operations" の社員が2人いる場合、"Unassigned" の社員が少なくとも3人いるかを確認します。いれば、"Operations" の社員を5人にし、"Unassigned" の社員を3人減らします。いなければエラーになります。要するに、"Unassigned" から "Operations" へ社員を移動しようとします。
- つまり、`setJobAssignment` の正しい使い方は次のとおりです:
  - まず、すべてのジョブを0に設定する。
  - その後、すべてのジョブを必要な人数に設定する。

総経験値が増えるのは次の場合です:

- 新しい社員を雇ったとき。新しい社員ごとに、総経験値が `getRandomInt(50, 100)` 増えます。
- START 状態のとき。サイクルごとの獲得量は次のとおりです:

$$
TotalExperienceGain = 0.0015\ast(TotalEmployees - UnassignedEmployees + InternEmployees\ast 9)
$$

- オフィスに社員が100人いて、全員がインターン以外のジョブに割り当てられている場合、サイクルごとに0.15の経験値を獲得します。ボーナス時間がない場合は、1時間あたり54の経験値になります。

サイクルごとの給与:

$$
Salary = 3\ast TotalEmployees\ast\left(AvgIntelligence+AvgCharisma+AvgCreativity+AvgEfficiency+\frac{TotalExperience}{TotalEmployees}\right)
$$

## アップグレード

アップグレード費用:

$$
UpgradeCost = BasePrice\ast\left( \frac{\sqrt[3]{1.09} - 1}{0.09} \right)\ast{1.09}^{\frac{CurrentSize}{3}}
$$

サイズ3からサイズnまでのアップグレード費用:

$$
UpgradeCost_{From\ 3\ to\ n} = \sum_{k = 3}^{n - 1}{BasePrice\ast\left( \frac{\sqrt[3]{1.09} - 1}{0.09} \right)\ast{1.09}^{\frac{k}{3}}}
$$

≡

$$
UpgradeCost_{From\ 3\ to\ n} = \sum_{k = 3}^{n - 1}{BasePrice\ast\left( \frac{\sqrt[3]{1.09} - 1}{0.09} \right)\ast\left( \sqrt[3]{1.09} \right)^{k}}
$$

≡

$$
UpgradeCost_{From\ 3\ to\ n} = BasePrice\ast\left( \frac{\sqrt[3]{1.09} - 1}{0.09} \right)\ast\left( \frac{\left( \sqrt[3]{1.09} \right)^{n} - 1.09}{\sqrt[3]{1.09} - 1} \right)
$$

≡

$$
UpgradeCost_{From\ 3\ to\ n} = BasePrice\ast\left( \frac{{1.09}^{\frac{n}{3}} - 1.09}{0.09} \right)
$$

サイズaからサイズbまでのアップグレード費用:

$$
UpgradeCost_{From\ a\ to\ b} = BasePrice\ast\left( \frac{{1.09}^{\frac{b}{3}} - {1.09}^{\frac{a}{3}}}{0.09} \right)
$$

`MaxCost` が与えられたときの最大サイズ:

$$
MaxSize = 3\ast\log_{1.09}\left( MaxCost\ast\frac{0.09}{BasePrice} + {1.09}^{\frac{CurrentSize}{3}} \right)
$$

## エネルギーとモラル

これらは START 状態で計算されます。

オフィスの社員数が9人以上になると、低下し始めます。最小値は10です。

PerfMult は、エネルギーとモラルを増減させる倍率です。

$$
InternMultiplier = 0.002\ast Min\left(\frac{1}{9},\frac{InternEmployees}{TotalEmployees}-\frac{1}{9}\right)\ast 9
$$

$$
PenaltyMultiplier = \begin{cases}0, & (CorpFunds > 0) \vee (DivisionLastCycleRevenue > DivisionLastCycleExpenses) \newline 0.001, & (CorpFunds < 0) \land (DivisionLastCycleRevenue < DivisionLastCycleExpenses)\end{cases}
$$

$$
PerfMult = \begin{cases}1.002, & TotalEmployees < 9 \newline 1 + InternMultiplier - PenaltyMultiplier, & TotalEmployees \geq 9\end{cases}
$$

お茶を買うと、エネルギーが一律で +2 されます。費用は社員1人あたり 500e3 です。

パーティーを開くと、`PartyMult` が計算されます。これは次のサイクルのモラルの計算に使われます。

$$
PartyMult = 1 + \frac{PartyCostPerEmployee}{10^{7}}
$$

`PartyMult` は社員数の影響を受けません。したがって、社員が1人しかいないうちに(合計費用が低いうちに)「大規模なパーティー」(`PartyCostPerEmployee` を高く設定)を開き、残りの社員はあとで雇うこともできます。

エネルギーとモラルは、サイクルごとにランダムな一律の減少があります。減少量の上限は、サイクルあたり 0.002 です。この値は非常に小さいので、問題にはなりません。

`PartyMult` が 1 より大きい場合、モラルが一律で増加します。`PartyMult` は `PartyCostPerEmployee` に基づくため、この増加量も `PartyCostPerEmployee` に基づきます。

$$
IncreaseOfMorale = (PartyMult - 1)\ast 10
$$

≡

$$
IncreaseOfMorale = \frac{PartyCostPerEmployee}{10^{6}}
$$

```typescript
const reduction = 0.002 * marketCycles;
const increase = this.partyMult > 1 ? (this.partyMult - 1) * 10 : 0;
this.avgEnergy = (this.avgEnergy - reduction * Math.random()) * perfMult + (this.teaPending ? 2 : 0);
this.avgMorale = ((this.avgMorale - reduction * Math.random()) * perfMult + increase) * this.partyMult;
```

エネルギーとモラルの低下に対抗する方法は3つあります:

- お茶を買い、パーティーを開く。この方法は常に使うべきです。自動化するスクリプトを書くのもとても簡単です。
- インターンを割り当てる。多くの人が、エネルギーとモラルの低下に対抗する比率として 1/9 を挙げます。この比率を使えるのは、企業/事業部が問題なく機能している場合だけです。そうでない場合はペナルティ倍率(0.001)がかかるため、この場合は 1/6 を使う必要があります。
- 研究アップグレードを2つ購入する: AutoBrew と AutoPartyManager。これらはエネルギーとモラルを最大値に保ちます。ただし、購入すべきではありません。RP は、ほかの有用な研究アップグレードに使うか、単に貯めておく方がよいです。

新しい社員を雇うと、`AvgEnergy` と `AvgMorale` がランダムな量だけ増加します。

```typescript
this.avgMorale = (this.avgMorale * this.numEmployees + getRandomInt(50, 100)) / (this.numEmployees + 1);
this.avgEnergy = (this.avgEnergy * this.numEmployees + getRandomInt(50, 100)) / (this.numEmployees + 1);
```

最適な `PartyCostPerEmployee`:

- ランダムな一律の減少は非常に小さいため、無視できます。
- `CurrentMorale` から `MaxMorale` まで `AvgMorale` を上げたいとします:

$$
\left( CurrentMorale\ast PerfMult + \frac{PartyCostPerEmployee}{10^{6}} \right)\ast\left( 1 + \frac{PartyCostPerEmployee}{10^{7}} \right) = MaxMorale
$$

- 次のように定義します:

$$
a = CurrentMorale
$$

$$
b = MaxMorale
$$

$$
k = PerfMult
$$

$$
x = PartyCostPerEmployee
$$

- 次の式が得られます:

$$
\left( a\ast k + \frac{x}{10^{6}} \right)\ast\left( 1 + \frac{x}{10^{7}} \right) = b
$$

≡

$$
x_{1} = - 500000\ast\left( \sqrt{(a\ast k - 10)^{2} + 40\ast b} + a\ast k + 10 \right)
$$

$$
x_{2} = 500000\ast\left( \sqrt{(a\ast k - 10)^{2} + 40\ast b} - a\ast k - 10 \right)
$$

- $x_{1}$ は常に負になります。したがって、解は $x_{2}$ だけです。

1回の大規模なパーティーは、複数の小規模なパーティーよりもコスト効率が低くなります。たとえば、モラルを 70→100 に上げるために1回の大規模なパーティーを開くと、70→80、80→90、90→100 の3回の小規模なパーティーよりも費用がかかります。

お茶やパーティーに出し惜しみはしないでください。エネルギーとモラルは、効率的なオフィスの運営に欠かせません。計算式は次の部分で確認できます。

- パーティーを開くときに社員1人あたり 500e3 を使うのは問題ありません。もっと使いたければ、それでも構いません。
- 常にエネルギーとモラルを最大に保つようにしてください。私は個人的に、エネルギー/モラルが 99.5 まで下がったら(関連する研究アップグレードを購入している場合は 109.5)、いつもお茶を買う・パーティーを開くようにしています。
- 1ラウンド目と2ラウンド目は、オフィスの規模が小さく、通常は9人未満なので、エネルギーとモラルは問題になりません。3ラウンド目以降は、毎サイクルお茶を買う・パーティーを開くようにしてください。

## ジョブごとの社員の生産量

各サイクルの START 状態では、すべてのステータスを使って「生産量」の値を計算します。これらの値は `office.employeeProductionByJob` に保存され、後で次の計算に使われます:

- RP
- マテリアルの品質
- 製品のステータス
- 事業部の原材料の生産量
- マテリアル/製品の MaxSalesVolume

計算式:

- Intelligence、Charisma、Creativity、Efficiency の倍率を計算します。これらは、平均値、アップグレードの効果、研究の効果の積です。
- 生産量の基礎値:

$$
ProductionBase = AvgMorale\ast AvgEnergy\ast 10^{-4}
$$

- 経験値:

$$
Exp = \frac{TotalExperience}{TotalEmployees}
$$

- 生産倍率:
  - Operations: $$ProductionMultiplier = 0.6\ast IntelligenceMult + 0.1\ast CharismaMult + Exp + 0.5\ast CreativityMult + EfficiencyMult$$
  - Engineer: $$ProductionMultiplier = IntelligenceMult + 0.1\ast CharismaMult + 1.5\ast Exp + EfficiencyMult$$
  - Business: $$ProductionMultiplier = 0.4\ast IntelligenceMult + CharismaMult + 0.5\ast Exp$$
  - Management: $$ProductionMultiplier = 2\ast CharismaMult + Exp + 0.2\ast CreativityMult + 0.7\ast EfficiencyMult$$
  - Research and Development: $$ProductionMultiplier = 1.5\ast IntelligenceMult + 0.8\ast Exp + CreativityMult + 0.5\ast EfficiencyMult$$
- $EmployeesJobCount = office.employeeJobs[JobName]$
- ジョブごとの社員の生産量:

$$
EmployeeProductionByJob = EmployeesJobCount\ast ProductionMultiplier\ast ProductionBase
$$

## 社員のステータスを計算する

`AvgIntelligence`、`AvgCharisma`、`AvgCreativity`、`AvgEfficiency` の4つのステータスは、NS API からは取得できません。

前の項の計算式と [Ceres Solver](./miscellany.md) を使えば、これらを計算できます。5つのジョブ(Operations、Engineer、Business、Management、Research and Development)のうち、少なくとも4つのジョブに最低1人ずつ社員がいる必要があります。
