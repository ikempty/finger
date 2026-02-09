(function () {
  "use strict";

  const MBTI_TYPES = Object.freeze([
    "INTJ", "INTP", "ENTJ", "ENTP",
    "INFJ", "INFP", "ENFJ", "ENFP",
    "ISTJ", "ISFJ", "ESTJ", "ESFJ",
    "ISTP", "ISFP", "ESTP", "ESFP"
  ]);

  const AXIS_GROUPS = Object.freeze({
    SN: ["SN_1", "SN_2", "SN_3", "SN_4"],
    TF: ["TF_1", "TF_2", "TF_3", "TF_4"],
    JP: ["JP_1", "JP_2", "JP_3", "JP_4"],
    EI: ["EI_1", "EI_2", "EI_3", "EI_4"]
  });

  const CONFLICTS = Object.freeze({
    SN_1: {
      axis: "SN",
      label: "具体と抽象の階層差",
      observe: [
        "{A}さんは{focusA}を先に確認し、{B}さんは{focusB}を先に語るため、同じ話でも入口がずれやすいです。",
        "{A}さんは{energyA}を順に並べ、{B}さんは全体の意味を先に示すため、会話の焦点が分かれやすいです。",
        "普段の雑談でも、{A}さんは目の前の材料を拾い、{B}さんは先の展開を読み取るため、テンポ差が出やすいです。",
        "二人とも真剣に聞いているのに、{A}さんは要点不足を感じ、{B}さんは視野不足を感じる場面が起きやすいです。"
      ],
      trigger: [
        "すれ違いの起点は、結論へ向かう前の説明レイヤーが一致していない瞬間です。",
        "{A}さんが確認したい事実と、{B}さんが伝えたい意味が同時に走ると、会話が平行線になりやすいです。",
        "相談の冒頭で、どこから話し始めるかを決めないまま進めると、互いに取り残されやすいです。",
        "短時間で決めたい場面ほど、説明順序の違いが誤解を増幅しやすいです。"
      ],
      mine: [
        "相手の視点を省略だと決めつける言い方は、関係に強いノイズを残しやすいです。",
        "『それは分かっている』と途中で切る反応は、信頼残高を一気に削りやすいです。",
        "背景を聞く前に正否だけで返すと、会話の温度が急に下がりやすいです。"
      ],
      prescription: [
        "最初の15秒で『今日は事実から合わせます』か『意図から合わせます』を宣言してください。",
        "要点を返す時は、相手の言葉を一度言い換えてから自分の意見を足してください。",
        "話が噛み合わないと感じたら『階層を一段そろえます』と合図して、前提を一文でそろえてください。",
        "結論の前に『いま見ている範囲』を共有し、同じ地図で会話を進めてください。"
      ]
    },
    SN_2: {
      axis: "SN",
      label: "未来案と現実着地の温度差",
      observe: [
        "{A}さんは今の制約から整え、{B}さんは可能性を広げるため、同じ提案でも熱量の置き場が変わりやすいです。",
        "{B}さんが未来像に火をつけるほど、{A}さんは実行条件の確認を急ぐ傾向が出やすいです。",
        "二人の会話は、夢を描く速度と現実へ落とす速度の差で、途中の印象が変わりやすいです。",
        "{A}さんは着地地点、{B}さんは伸びしろを守ろうとするため、善意なのに圧として受け取られやすいです。"
      ],
      trigger: [
        "起点は、アイデアを評価するタイミングが早すぎる場面です。",
        "案を出した直後に実務の穴を列挙すると、勢いが否定されたように感じやすいです。",
        "逆に、制約の話を後回しにし過ぎると、現実担当の不安が先に膨らみやすいです。",
        "未来像と運用条件を同じ文脈で混ぜると、互いの優先順位が見えにくくなります。"
      ],
      mine: [
        "『理想論です』だけで切る反応は、相手の挑戦意欲を削りやすいです。",
        "『今は無理です』を理由なしで返すと、対話の余地を閉じてしまいやすいです。",
        "夢の話に現実の不安を重ねて黙ると、無関心だと誤読されやすいです。"
      ],
      prescription: [
        "提案時は最初に『発散5分、収束5分で進めます』と時間を区切ってください。",
        "未来案を聞いた側は、最初の一言を肯定で返してから条件を二つまでに絞って確認してください。",
        "現実面を話す時は『止めるためではなく通すためです』と目的を明示してください。",
        "最後に『今日決めること・持ち帰ること』を一行で分けて、熱量を守ったまま着地してください。"
      ]
    },
    SN_3: {
      axis: "SN",
      label: "情報粒度のミスマッチ",
      observe: [
        "{A}さんは細部を積み上げ、{B}さんは輪郭を先に掴むため、必要だと思う情報量が違いやすいです。",
        "説明の途中で、{A}さんは抜け漏れを気にし、{B}さんは要点の遅れを気にしやすいです。",
        "二人の会話は、丁寧さとスピードのどちらを優先するかで満足度が分かれやすいです。",
        "{A}さんの補足は安心材料になり、同時に{B}さんには遠回りに映る場面が出やすいです。"
      ],
      trigger: [
        "起点は、どの粒度まで共有すれば十分かを決めないまま話し始める瞬間です。",
        "要約を求める側と根拠を並べたい側が同時に急ぐと、互いに雑だと感じやすいです。",
        "急ぎの連絡で背景説明が長いと、受け手は優先順位を見失いやすいです。",
        "逆に結論だけが先行すると、説明不足の不安が後で噴き出しやすいです。"
      ],
      mine: [
        "情報を省いたことを責任放棄だと決めつけると、協力姿勢が鈍りやすいです。",
        "細部を確認する相手を重いと評すると、対話の安全性が下がりやすいです。",
        "要点要求を雑談拒否として受け取ると、目的共有が止まりやすいです。"
      ],
      prescription: [
        "会話の冒頭で『一分要約』か『三分詳細』かを選んでから始めてください。",
        "要点派は最後に一つだけ根拠を聞き、詳細派は最初に結論を一文で置いてください。",
        "連絡文は『結論・理由・次の一手』の三段でそろえると、双方の負担が下がります。",
        "噛み合わない時は『粒度を上げます／下げます』の一言で会話の解像度を調整してください。"
      ]
    },
    SN_4: {
      axis: "SN",
      label: "見え方の慣れによる盲点",
      observe: [
        "二人は{focusA}と{focusB}のどちらを自然に拾うかが異なり、相手の注目点を見落としやすいです。",
        "会話が順調な日ほど、自分の見え方が標準だと感じて、確認の一言が省かれやすいです。",
        "小さな違和感を後回しにすると、後で『前から言っていた』の衝突が起きやすいです。",
        "互いに悪意はないのに、見えている景色の差が静かに積み上がりやすい組み合わせです。"
      ],
      trigger: [
        "起点は、共有したつもりの前提が実は共有されていない場面です。",
        "慣れた関係ほど確認が短くなり、解釈違いがそのまま進行しやすいです。",
        "忙しい日に省略が増えると、細かな違和感が説明不足のまま残りやすいです。",
        "どちらも分かっている前提で進めると、修正コストが後半で急に上がりやすいです。"
      ],
      mine: [
        "『いつも通りです』で詳細確認を飛ばす癖は、すれ違いを固定化しやすいです。",
        "後出しで基準を追加すると、相手は試されている感覚になりやすいです。",
        "違和感を黙って貯める対応は、ある日まとめて爆発しやすいです。"
      ],
      prescription: [
        "毎日の会話で最後に『今日の前提を一行で確認します』を習慣にしてください。",
        "予定や約束は、要点だけでも文字に残して認識差を可視化してください。",
        "違和感が小さいうちに『今の解釈で合っていますか』と軽く確認してください。",
        "言わなくても伝わる前提を減らし、言葉で合意する量を少し増やしてください。"
      ]
    },
    TF_1: {
      axis: "TF",
      label: "正しさと気持ちの優先差",
      observe: [
        "{A}さんは{focusA}を守り、{B}さんは{focusB}を守るため、同じ助言でも受け取り方が変わりやすいです。",
        "{A}さんの誠実な指摘が、{B}さんには温度不足に見える場面が出やすいです。",
        "{B}さんの配慮ある言葉が、{A}さんには論点回避に映ることがあります。",
        "二人は優しさの定義が違うだけで、目的そのものは同じ方向を向きやすいです。"
      ],
      trigger: [
        "起点は、結論の正確さと心の受け止めやすさを同時に満たそうとして順序が崩れる瞬間です。",
        "問題解決の場面で感情確認を飛ばすと、内容以前に距離感が悪化しやすいです。",
        "逆に気遣いだけが続くと、具体策不足への不安が残りやすいです。",
        "語気が少し強いだけで、意図よりも態度が先に評価されやすいです。"
      ],
      mine: [
        "『事実です』を盾にした強い言い切りは、信頼の通路を細くしやすいです。",
        "気持ちを守るために論点を曖昧にすると、後で同じ摩擦が再発しやすいです。",
        "正しさか優しさかの二択で責めると、どちらも守れなくなりやすいです。"
      ],
      prescription: [
        "伝える順序を『気持ちを受け止める一文→事実→提案』に固定してください。",
        "指摘時は語尾を一段柔らかくし、断定は根拠とセットで短く示してください。",
        "感情側が話す時は『共感が欲しいのか、解決案が欲しいのか』を先に宣言してください。",
        "会話の終わりに『今日の合意点』を一つだけ言語化し、安心と前進を同時に残してください。"
      ]
    },
    TF_2: {
      axis: "TF",
      label: "共感要求と解決提案のズレ",
      observe: [
        "{B}さんが気持ちの受け皿を求める場面で、{A}さんは改善策を急ぎやすいです。",
        "{A}さんは善意で最短ルートを示し、{B}さんはまず理解された実感を求めやすいです。",
        "会話の満足度は、正解の有無より反応の順番で大きく変わりやすいです。",
        "二人は支えたい気持ちは同じでも、差し出す形がずれる瞬間が起きやすいです。"
      ],
      trigger: [
        "起点は、相談のゴール設定をせずに返答を始める瞬間です。",
        "悩みを聞いた直後にToDo化すると、評価された感覚が先に立ちやすいです。",
        "逆に共感だけで終えると、実務面の不安が解消されずに残りやすいです。",
        "疲れている日に反応速度が落ちると、無関心だと誤解されやすいです。"
      ],
      mine: [
        "『それならこうすればいいです』の連打は、会話の居場所を奪いやすいです。",
        "共感を形式だけで返すと、薄い励ましだと見抜かれやすいです。",
        "助け方の違いを優劣に置き換えると、協力関係が崩れやすいです。"
      ],
      prescription: [
        "相談の最初に『今日は共感優先ですか、提案優先ですか』と確認してください。",
        "提案する時は一案だけ示し、『必要なら続きも考えます』と余白を残してください。",
        "共感する時は相手の言葉を一度要約し、理解した内容を明確に返してください。",
        "会話の最後に次の一歩を一つだけ決め、感情と行動の両方を閉じてください。"
      ]
    },
    TF_3: {
      axis: "TF",
      label: "指摘タイミングの衝突",
      observe: [
        "{A}さんは早めの修正を重視し、{B}さんは受け止めやすい時点を重視するため、指摘の時機がずれやすいです。",
        "同じ内容でも、今言うか後で言うかで、二人の評価が逆転しやすいです。",
        "{A}さんの即時フィードバックは実用的ですが、{B}さんには急襲に感じられることがあります。",
        "{B}さんの配慮ある保留は丁寧ですが、{A}さんには先送りに見えることがあります。"
      ],
      trigger: [
        "起点は、相手の受信状態を確認せずに改善点を出す場面です。",
        "人前や移動中など余裕がない場での指摘は、内容より防御反応を呼びやすいです。",
        "タイミングを遅らせ過ぎると、なぜ今なのかという反発が出やすいです。",
        "短いメッセージで厳しめの語を使うと、必要以上に硬く伝わりやすいです。"
      ],
      mine: [
        "正論を急ぐあまり、相手の体勢を無視すると逆効果になりやすいです。",
        "言いづらさを理由に改善点を溜めると、まとめて重くなりやすいです。",
        "伝え方の失敗を性格批判に変えると、次の対話が閉じやすいです。"
      ],
      prescription: [
        "指摘の前に『今、二分だけ確認しても大丈夫ですか』と許可を取ってください。",
        "重い内容は対面か音声で伝え、文字では要点と意図だけに絞ってください。",
        "受け手は『今は受け止めます／後で聞きたいです』を明確に返して調整してください。",
        "会話の締めで『責めたいのではなく整えたいです』と目的を再確認してください。"
      ]
    },
    TF_4: {
      axis: "TF",
      label: "評価語の受け取り差",
      observe: [
        "褒め言葉や注意の言葉で、{A}さんは{focusA}を読み取り、{B}さんは{focusB}を読み取りやすいです。",
        "同じ一言でも、意図した励ましが評価の圧に変換される場面が起きやすいです。",
        "二人は言葉の内容より、言い方と文脈で安心度が変わりやすいです。",
        "気遣いのつもりが管理に見えたり、改善のつもりが否定に見えたりしやすい組み合わせです。"
      ],
      trigger: [
        "起点は、評価語を具体例なしで渡す瞬間です。",
        "『すごいです』『違います』のような短語だけでは、解釈が広がり過ぎやすいです。",
        "疲れている日は語気の微差が拡大され、意図が逆に読まれやすいです。",
        "相手の努力過程に触れず結果だけを評すると、温度差が残りやすいです。"
      ],
      mine: [
        "曖昧な称賛を連発すると、社交辞令だと受け取られやすいです。",
        "改善要求だけを並べると、評価されていない感覚が強まりやすいです。",
        "言葉尻だけを責めると、改善より防御が先に立ちやすいです。"
      ],
      prescription: [
        "褒める時は『どの行動が良かったか』を具体例で一つ添えてください。",
        "注意する時は『期待している点』を先に置いてから要改善点を短く伝えてください。",
        "受け手は曖昧に感じたら『どの部分を指していますか』と確認して誤読を減らしてください。",
        "日常会話に『助かった点の共有』を入れ、評価語の地ならしをしておいてください。"
      ]
    },
    JP_1: {
      axis: "JP",
      label: "計画固定と即興変更の摩擦",
      observe: [
        "{A}さんは{focusA}で安心し、{B}さんは{focusB}で力を発揮するため、進め方で衝突しやすいです。",
        "{A}さんは先に枠を作り、{B}さんは状況で最適化するため、途中変更の評価が割れやすいです。",
        "二人は目標は共有しやすい一方で、そこへ向かうルートで温度差が出やすいです。",
        "予定を守る誠実さと柔軟に対応する誠実さが、別の形で現れやすい組み合わせです。"
      ],
      trigger: [
        "起点は、変更の裁量範囲を決めないまま実行に入る瞬間です。",
        "予定変更を相談なしで進めると、信頼より先に不安が立ち上がりやすいです。",
        "逆に細部まで固定し過ぎると、現場で動く余地がなくなり摩擦が増えやすいです。",
        "締切直前は双方が正義感で動くため、言葉が硬くなりやすいです。"
      ],
      mine: [
        "変更を責任感の欠如と決めつけると、協力の通路が狭くなりやすいです。",
        "計画を融通のなさと批判すると、安心の土台が崩れやすいです。",
        "不満をその場で言わず、後でまとめて出すと修復コストが上がりやすいです。"
      ],
      prescription: [
        "開始前に『固定項目』と『変更可能項目』を二列で分けて合意してください。",
        "変更が必要になったら、理由・影響・代替案を30秒で共有してから動いてください。",
        "計画側は週に一度、柔軟側の成功パターンを明文化して取り込んでください。",
        "柔軟側は締切の節目だけは前倒しで共有し、安心を先に作ってください。"
      ]
    },
    JP_2: {
      axis: "JP",
      label: "締切感覚のズレ",
      observe: [
        "{A}さんは早めに確定したく、{B}さんは情報が揃ってから決めたくなるため、決定タイミングがずれやすいです。",
        "同じ締切でも、{A}さんは余白を守り、{B}さんは最適化の余地を守る傾向があります。",
        "二人の焦り方が違うため、急いでいるのに急いで見えない誤解が起きやすいです。",
        "準備の速度と判断の速度が別軸で動くため、進捗感が一致しにくいです。"
      ],
      trigger: [
        "起点は、『いつ決めるか』と『いつ出すか』を同じだと見なす瞬間です。",
        "締切日だけを共有し、途中の確認点を置かないと、後半に負荷が集中しやすいです。",
        "先延ばしに見える行動の裏に検討意図があることを見落とすと、評価が荒れやすいです。",
        "反対に、早決めの意図を支配だと誤読すると、協力が鈍りやすいです。"
      ],
      mine: [
        "『まだ決めないのですか』の連打は、対話より防御を誘発しやすいです。",
        "期限直前に期待値を追加すると、相手の集中を崩しやすいです。",
        "準備速度の差をやる気の差だと断定すると、信頼が傷みやすいです。"
      ],
      prescription: [
        "締切を『仮決定日』と『最終確定日』の二段で共有してください。",
        "毎回のタスクで、中間チェックを一つだけ先に置いて認識差を縮めてください。",
        "早決め側は変更余地を明示し、慎重側は判断期限を自分から宣言してください。",
        "連絡時は『今決めること』と『後で決めること』を明確に分けて送ってください。"
      ]
    },
    JP_3: {
      axis: "JP",
      label: "整理優先と着手優先の差",
      observe: [
        "{A}さんは整理してから動き、{B}さんは動きながら整えるため、着手前の会話で差が出やすいです。",
        "{A}さんには準備が安心に直結し、{B}さんには行動開始が安心に直結しやすいです。",
        "同じ目標でも、準備時間の取り方で効率評価が逆転しやすいです。",
        "二人は遅い速いではなく、安心を作る手順が違うだけという側面が強いです。"
      ],
      trigger: [
        "起点は、着手条件の定義が一致していないまま開始号令を出す場面です。",
        "準備中に急かす言葉が入ると、品質不安が一気に上がりやすいです。",
        "逆に検討が長引くと、行動側は停滞感で集中が切れやすいです。",
        "役割分担が曖昧なまま進むと、双方が相手待ちだと誤読しやすいです。"
      ],
      mine: [
        "準備を慎重さではなく遅さと決めつけると、協力意欲が落ちやすいです。",
        "即着手を雑さと決めつけると、実験的な強みを失いやすいです。",
        "相手の進め方を矯正対象にすると、学習より反発が先に出やすいです。"
      ],
      prescription: [
        "着手前に『準備10分→試行10分』のように両方式を短く混ぜてください。",
        "準備側は着手条件を三点で明文化し、行動側は試行結果を即時共有してください。",
        "途中で迷ったら『今は品質優先か速度優先か』を口頭で再確認してください。",
        "終わりに『次回も使う手順』を一つだけ残し、再現性を積み上げてください。"
      ]
    },
    JP_4: {
      axis: "JP",
      label: "連絡頻度と安心感の差",
      observe: [
        "{A}さんは先回り連絡で安心し、{B}さんは必要時連絡で集中を守るため、連絡密度に差が出やすいです。",
        "既読後の反応速度に対する期待値が異なり、小さな不安が積み上がりやすいです。",
        "二人とも相手を大事にしていても、連絡の理想形が違うため誤解されやすいです。",
        "沈黙の意味づけがずれると、内容より先に気分が揺れやすくなります。"
      ],
      trigger: [
        "起点は、返信ルールを暗黙のまま運用する場面です。",
        "忙しい日の無言時間が長いと、放置なのか集中なのか判別しづらくなります。",
        "細かな報告が続き過ぎると、監視されている感覚に変わりやすいです。",
        "逆に報告が少な過ぎると、関心が薄れたと誤読されやすいです。"
      ],
      mine: [
        "反応速度で愛情を測る言い方は、関係の余白を狭めやすいです。",
        "未返信を責め口調で詰めると、防衛反応を強めやすいです。",
        "連絡スタイルを無断で変えると、信頼の見通しが揺らぎやすいです。"
      ],
      prescription: [
        "平日と休日で返信ルールを分け、目安時間を先に共有してください。",
        "忙しい時は『今は集中中です。後で返します』の定型文を使ってください。",
        "連絡密度に不安が出たら、責めずに『安心できる頻度』を具体数字で伝えてください。",
        "週に一度だけ、連絡スタイルの見直しを二分で行い微調整してください。"
      ]
    },
    EI_1: {
      axis: "EI",
      label: "その場処理と一人整理の差",
      observe: [
        "{A}さんは{focusA}で落ち着き、{B}さんは{focusB}で落ち着くため、反応速度に差が出やすいです。",
        "{A}さんは会話中に考えを更新し、{B}さんは沈黙時間で整理する傾向があります。",
        "返答が早い誠実さと、考えてから返す誠実さが別方向に現れやすいです。",
        "二人は関心が薄いのではなく、処理工程が違うだけという場面が多いです。"
      ],
      trigger: [
        "起点は、即答を求める場面で整理時間の必要性が見落とされる瞬間です。",
        "沈黙を拒絶だと受け取ると、関係全体の解釈が厳しくなりやすいです。",
        "逆に会話の連打を圧だと受け取ると、連携の速度が落ちやすいです。",
        "重要な話ほど処理差が広がり、誤読が生まれやすくなります。"
      ],
      mine: [
        "返答の速さだけで誠意を判定すると、相手の強みを取りこぼしやすいです。",
        "整理中の沈黙に追撃すると、内容より負荷が先に残りやすいです。",
        "会話欲求を否定すると、相談の入口が細くなりやすいです。"
      ],
      prescription: [
        "重要な相談では『今話す回』と『後で返す回』をセットで設計してください。",
        "即時型は質問を一つに絞り、熟考型は返答予定時刻を先に伝えてください。",
        "沈黙が必要な時は『整理中です。気持ちは離れていません』と明文化してください。",
        "会話後に三行メモを共有し、処理速度差を情報共有で埋めてください。"
      ]
    },
    EI_2: {
      axis: "EI",
      label: "人前での振る舞い差",
      observe: [
        "{A}さんは場の空気へ反応しやすく、{B}さんは内側の安全を優先しやすいため、人前での温度がずれやすいです。",
        "集まりの場で、{A}さんは外向きに調整し、{B}さんは負荷管理を優先する傾向があります。",
        "二人の印象差は愛情差ではなく、社交コスト配分の違いとして現れやすいです。",
        "同席イベントでは、楽しさの表現量が違うことで誤読が起きやすいです。"
      ],
      trigger: [
        "起点は、人前で求める役割を事前共有しないまま場に入る瞬間です。",
        "片方が盛り上げを期待し、片方が静かな伴走を想定すると齟齬が生まれやすいです。",
        "帰宅後に評価だけを伝えると、防御反応が残りやすいです。",
        "社交場での沈黙を態度問題として扱うと、翌日の回復が遅れやすいです。"
      ],
      mine: [
        "人前での比較や採点は、自己防衛を強く引き起こしやすいです。",
        "社交努力を当然扱いすると、見えない消耗が積み上がりやすいです。",
        "場のノリを正解として押しつけると、信頼の余白が減りやすいです。"
      ],
      prescription: [
        "外出前に『今日はどこまで社交しますか』を30秒で共有してください。",
        "イベント中は合図語を一つ決め、疲労が限界になる前に離脱判断してください。",
        "帰宅後は反省会ではなく『助かった行動』を先に一つ伝えてください。",
        "次回改善は一項目だけに絞り、成功体験を先に積み上げてください。"
      ]
    },
    EI_3: {
      axis: "EI",
      label: "充電方法の違い",
      observe: [
        "{A}さんは{energyA}で回復し、{B}さんは{energyB}で回復するため、休日の理想像がずれやすいです。",
        "疲れている時ほど、会いたい欲求と一人時間欲求の差がはっきり出やすいです。",
        "二人は距離を取りたいのではなく、回復ルートが違うだけのことが多いです。",
        "気力の戻し方が異なるため、同じ提案でも重さの感じ方が変わりやすいです。"
      ],
      trigger: [
        "起点は、回復時間をわがままと誤解する瞬間です。",
        "予定を詰める提案が続くと、静かな回復が必要な側は先に消耗しやすいです。",
        "反対に単独時間が続き過ぎると、接続を重視する側に不安が残りやすいです。",
        "疲労時に意図説明を省くと、拒絶や放置として読まれやすくなります。"
      ],
      mine: [
        "回復の仕方に優劣をつけると、相手理解が一気に難しくなりやすいです。",
        "連絡を切って休む場合に説明を省くと、不信が先に育ちやすいです。",
        "会う頻度を義務化すると、回復そのものがタスク化しやすいです。"
      ],
      prescription: [
        "週の予定に『一緒に回復する時間』と『別々に回復する時間』を両方入れてください。",
        "一人時間が必要な側は終了時刻を伝え、接続側はその時間を尊重してください。",
        "会う日は短くても質を上げる設計にし、疲労日の無理な延長を避けてください。",
        "回復できた後に感謝を一言返し、距離が関係維持の手段だと再確認してください。"
      ]
    },
    EI_4: {
      axis: "EI",
      label: "話題の深さと広さの差",
      observe: [
        "{A}さんは話題を広く回しやすく、{B}さんは深く掘り下げやすいため、会話満足の条件がずれやすいです。",
        "短い会話で元気になる側と、濃い会話で満たされる側の差が出やすいです。",
        "同じ時間を使っても、話題数と掘り下げ量の配分で評価が分かれやすいです。",
        "二人は会話好き同士でも、欲しい密度が違うため疲労ポイントが異なりやすいです。"
      ],
      trigger: [
        "起点は、会話の目的を決めずに量だけ増やす場面です。",
        "広げたい側が深掘りを打ち切ると、相手は軽く扱われたと感じやすいです。",
        "深めたい側が一点に長く留まると、相手は拘束感を抱きやすいです。",
        "疲れている日に会話負荷が偏ると、翌日まで尾を引きやすいです。"
      ],
      mine: [
        "話題選択を人格評価に直結させると、対話の自由度が落ちやすいです。",
        "深さを求める声を重さ扱いすると、安心して話せる場が減りやすいです。",
        "広さを求める声を浅さ扱いすると、会話の楽しさが痩せやすいです。"
      ],
      prescription: [
        "会話の冒頭で『今日は広く話しますか、深く話しますか』を決めてください。",
        "広さ重視の日は一テーマ三分、深さ重視の日は一テーマ十五分を目安にしてください。",
        "途中で密度が合わない時は『今は広さを優先します／深さを優先します』と宣言してください。",
        "週に一度は互いの好みを入れ替えて話し、相手の呼吸を体感してください。"
      ]
    }
  });

  function toDateKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}${m}${d}`;
  }

  function hashString(value) {
    let hash = 2166136261;
    for (let i = 0; i < value.length; i += 1) {
      hash ^= value.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function createRng(seed) {
    let t = seed >>> 0;
    return function next() {
      t += 0x6d2b79f5;
      let x = Math.imul(t ^ (t >>> 15), 1 | t);
      x ^= x + Math.imul(x ^ (x >>> 7), 61 | x);
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }

  function pickOne(rng, list) {
    return list[Math.floor(rng() * list.length)];
  }

  function pickManyUnique(rng, list, count) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy.slice(0, Math.min(count, copy.length));
  }

  function fillTemplate(text, vars) {
    return text.replace(/\{([A-Za-z0-9_]+)\}/g, function replacer(_, key) {
      return Object.prototype.hasOwnProperty.call(vars, key) ? vars[key] : "";
    });
  }

  function splitAxes(mbti) {
    return {
      EI: mbti.charAt(0),
      SN: mbti.charAt(1),
      TF: mbti.charAt(2),
      JP: mbti.charAt(3)
    };
  }

  function getRoleContext(axis, aLetter, bLetter) {
    if (axis === "SN") {
      if (aLetter === "S" && bLetter === "N") {
        return { roleA: "具体側", roleB: "抽象側", focusA: "事実", focusB: "意味", energyA: "手順", energyB: "可能性" };
      }
      if (aLetter === "N" && bLetter === "S") {
        return { roleA: "抽象側", roleB: "具体側", focusA: "意味", focusB: "事実", energyA: "可能性", energyB: "手順" };
      }
      if (aLetter === "S" && bLetter === "S") {
        return { roleA: "具体側", roleB: "具体側", focusA: "事実", focusB: "事実", energyA: "手順", energyB: "手順" };
      }
      return { roleA: "抽象側", roleB: "抽象側", focusA: "意味", focusB: "意味", energyA: "可能性", energyB: "可能性" };
    }

    if (axis === "TF") {
      if (aLetter === "T" && bLetter === "F") {
        return { roleA: "論理側", roleB: "感情側", focusA: "正確さ", focusB: "気持ち", energyA: "結論", energyB: "共感" };
      }
      if (aLetter === "F" && bLetter === "T") {
        return { roleA: "感情側", roleB: "論理側", focusA: "気持ち", focusB: "正確さ", energyA: "共感", energyB: "結論" };
      }
      if (aLetter === "T" && bLetter === "T") {
        return { roleA: "論理側", roleB: "論理側", focusA: "正確さ", focusB: "正確さ", energyA: "結論", energyB: "結論" };
      }
      return { roleA: "感情側", roleB: "感情側", focusA: "気持ち", focusB: "気持ち", energyA: "共感", energyB: "共感" };
    }

    if (axis === "JP") {
      if (aLetter === "J" && bLetter === "P") {
        return { roleA: "計画側", roleB: "柔軟側", focusA: "段取り", focusB: "流れ", energyA: "先に決める", energyB: "動きながら決める" };
      }
      if (aLetter === "P" && bLetter === "J") {
        return { roleA: "柔軟側", roleB: "計画側", focusA: "流れ", focusB: "段取り", energyA: "動きながら決める", energyB: "先に決める" };
      }
      if (aLetter === "J" && bLetter === "J") {
        return { roleA: "計画側", roleB: "計画側", focusA: "段取り", focusB: "段取り", energyA: "先に決める", energyB: "先に決める" };
      }
      return { roleA: "柔軟側", roleB: "柔軟側", focusA: "流れ", focusB: "流れ", energyA: "動きながら決める", energyB: "動きながら決める" };
    }

    if (aLetter === "E" && bLetter === "I") {
      return { roleA: "外向側", roleB: "内向側", focusA: "会話で処理", focusB: "一人で整理", energyA: "対話", energyB: "沈黙" };
    }
    if (aLetter === "I" && bLetter === "E") {
      return { roleA: "内向側", roleB: "外向側", focusA: "一人で整理", focusB: "会話で処理", energyA: "沈黙", energyB: "対話" };
    }
    if (aLetter === "E" && bLetter === "E") {
      return { roleA: "外向側", roleB: "外向側", focusA: "会話で処理", focusB: "会話で処理", energyA: "対話", energyB: "対話" };
    }
    return { roleA: "内向側", roleB: "内向側", focusA: "一人で整理", focusB: "一人で整理", energyA: "沈黙", energyB: "沈黙" };
  }

  function chooseConflictIds(axesA, axesB, rng) {
    const differingAxes = [];
    if (axesA.SN !== axesB.SN) differingAxes.push("SN");
    if (axesA.TF !== axesB.TF) differingAxes.push("TF");
    if (axesA.JP !== axesB.JP) differingAxes.push("JP");
    if (axesA.EI !== axesB.EI) differingAxes.push("EI");

    const candidates = [];
    if (differingAxes.length > 0) {
      for (let i = 0; i < differingAxes.length; i += 1) {
        const axis = differingAxes[i];
        const group = AXIS_GROUPS[axis];
        candidates.push(pickOne(rng, group));
      }
    } else {
      const fallback = ["SN_4", "TF_4", "JP_4", "EI_4"];
      candidates.push(pickOne(rng, fallback));
      if (rng() < 0.45) {
        const remain = fallback.filter(function filter(item) {
          return item !== candidates[0];
        });
        candidates.push(pickOne(rng, remain));
      }
    }

    const mainId = pickOne(rng, candidates);
    let subId = null;
    const remain = candidates.filter(function filter(id) {
      return id !== mainId;
    });
    if (remain.length > 0 && rng() < 0.72) {
      subId = pickOne(rng, remain);
    }
    return subId ? [mainId, subId] : [mainId];
  }

  function renderConflict(conflictId, vars, axesA, axesB) {
    const conflict = CONFLICTS[conflictId];
    const axis = conflict.axis;
    const roleContext = getRoleContext(axis, axesA[axis], axesB[axis]);
    const merged = Object.assign({}, vars, roleContext);
    return {
      id: conflictId,
      axis: axis,
      label: conflict.label,
      roleContext: roleContext,
      observe: conflict.observe.map(function mapItem(text) {
        return fillTemplate(text, merged);
      }),
      trigger: conflict.trigger.map(function mapItem(text) {
        return fillTemplate(text, merged);
      }),
      mine: conflict.mine.map(function mapItem(text) {
        return fillTemplate(text, merged);
      }),
      prescription: conflict.prescription.map(function mapItem(text) {
        return fillTemplate(text, merged);
      })
    };
  }

  function joinTwo(mainPool, subPool, rng) {
    const first = pickOne(rng, mainPool);
    const candidatePool = subPool && subPool.length ? subPool : mainPool.filter(function filter(line) {
      return line !== first;
    });
    const second = candidatePool.length ? pickOne(rng, candidatePool) : first;
    return `${first} ${second}`;
  }

  const PLAYFUL_TONE = Object.freeze({
    observeLeads: [
      "まず二人の掛け合いを見ていると、こんな癖が出ています。",
      "ここが面白いところで、会話の入り方に二人らしさが出ています。",
      "会話の波形をのぞくと、二人のテンポにこの特徴が見えます。"
    ],
    triggerLeads: [
      "すれ違いのスイッチは、だいたいこの瞬間に入ります。",
      "空気がピリッとしやすいのは、次のタイミングです。",
      "悪意ではなく、噛み合いがズレる入口はここです。"
    ],
    triggerNudges: [
      "この場面、心当たりがある日はかなり精度高めです。",
      "ここが整うだけで、会話の重さはかなり下げやすいです。",
      "忙しい日ほど再現しやすいので、先回りして気づけると強いです。"
    ],
    mineLeads: [
      "ここは地雷ポイントなので、短く刺します。",
      "二人の関係で効きやすいNGは、次の一手です。",
      "笑って済ませたいですが、ここは本当に火力が高いです。"
    ],
    mineNudges: [
      "この言い方が出る日は、いったん深呼吸が正解です。",
      "ここだけ避けると、不要な衝突はかなり減らしやすいです。",
      "この地雷は小さく見えて、あとから効いてきやすいです。"
    ],
    prescriptionLeads: [
      "処方箋はシンプルに二つです。",
      "明日から効きやすい動きは、この二手で十分です。",
      "難しい理論より、まずは次の二つを回してください。"
    ],
    prescriptionNudges: [
      "この順番で回すと、二人の掛け合いが自然に軽くなりやすいです。",
      "まず一週間だけ試すと、体感で差が出やすいです。",
      "二人専用の会話テンポが作れれば、空気はかなり安定しやすいです。"
    ],
    summaryTemplates: [
      "{label}が鍵です。{A}さんの一歩に{B}さんがどう返すかをそろえると、会話が一気に回りやすくなります。",
      "{label}が鍵です。{A}さんと{B}さんは反応の順番を合わせるだけで、詰まりがほどけやすいです。",
      "{label}が鍵です。二人の掛け合いは相性があるので、返し方を決めると流れが整いやすいです。"
    ]
  });

  function buildAxisScenario(axis, userA, userB, roleContext, rng) {
    const A = userA.name;
    const B = userB.name;
    const roleA = roleContext || { focusA: "視点A", focusB: "視点B", energyA: "動きA", energyB: "動きB" };

    const poolByAxis = {
      SN: [
        `${A}さんが${roleA.focusA}から話し始めると、${B}さんは${roleA.focusB}を先に聞きたくなりやすいです。まるで同じ地図を別の縮尺で見ている状態です。`,
        `${A}さんが${roleA.focusA}を整えるほど、${B}さんは${roleA.focusB}へ飛びたくなりやすいです。会話のカメラ倍率がズレる時に起きる反応です。`
      ],
      TF: [
        `${A}さんが${roleA.focusA}を守ろうとすると、${B}さんは${roleA.focusB}の温度を先に確かめたくなりやすいです。取扱説明書モードと保健室モードが同時に起動しているイメージです。`,
        `${A}さんが${roleA.focusA}を短くまとめると、${B}さんは${roleA.focusB}をもう一段欲しくなりやすいです。優しさの型が違うだけで、目的は同じです。`
      ],
      JP: [
        `${A}さんが${roleA.energyA}で進めると、${B}さんは${roleA.energyB}で調整したくなりやすいです。旅のしおり派と現地アレンジ派の掛け合いに近いです。`,
        `${A}さんが${roleA.focusA}を固定すると、${B}さんは${roleA.focusB}を見て動かしたくなりやすいです。段取りと瞬発力の得意分野がぶつかる瞬間です。`
      ],
      EI: [
        `${A}さんが${roleA.energyA}で回復し、${B}さんが${roleA.energyB}で回復するため、返答テンポに差が出やすいです。実況席と編集室が同時進行しているような状態です。`,
        `${A}さんが${roleA.focusA}を始めると、${B}さんは${roleA.focusB}の時間を確保したくなりやすいです。距離の問題ではなく、充電方式の違いです。`
      ]
    };

    const pool = poolByAxis[axis] || poolByAxis.SN;
    return pickOne(rng, pool);
  }

  const HOUSE_ACCIDENT_PATTERNS = Object.freeze([
    Object.freeze({
      id: "P1",
      first: "ゴミ袋が7割で替える人と、限界まで詰める人の組み合わせです。",
      second: "どっちが正しいかではなく、基準が違うだけです。"
    }),
    Object.freeze({
      id: "P2",
      first: "皿洗いが終わっても、シンクの水滴を拭くかで空気が変わります。",
      second: "終わりの定義が違うだけです。"
    }),
    Object.freeze({
      id: "P3",
      first: "床の髪の毛が1〜2本で気になる人と、気にならない人の組み合わせです。",
      second: "清潔の基準が違うだけです。"
    }),
    Object.freeze({
      id: "P4",
      first: "トイレットペーパーの交換が、なぜか片方に寄りやすいです。",
      second: "量ではなく、気づく責任が偏るだけです。"
    }),
    Object.freeze({
      id: "P5",
      first: "洗濯物を畳むタイミングが噛み合いません。",
      second: "都度派とまとめ派のズレが出るだけです。"
    }),
    Object.freeze({
      id: "P6",
      first: "在庫が切れてから買う人と、切れる前に補充する人の組み合わせです。",
      second: "心配性ではなく、基準が違うだけです。"
    }),
    Object.freeze({
      id: "P7",
      first: "浴室の排水口に気づいた人が、先に触る流れになりやすいです。",
      second: "手間の量ではなく、気づく順番が違うだけです。"
    }),
    Object.freeze({
      id: "P8",
      first: "キッチン布巾の交換時期がずれて、片方だけが先に気になりやすいです。",
      second: "衛生の感覚が違うだけです。"
    }),
    Object.freeze({
      id: "P9",
      first: "詰め替え容器が空でも、本体を買うタイミングが揃いにくいです。",
      second: "危機感のラインが違うだけです。"
    }),
    Object.freeze({
      id: "P10",
      first: "食器を拭いてしまう人と、自然乾燥で戻す人で小さく噛み合いにくいです。",
      second: "丁寧さではなく、完了の線引きが違うだけです。"
    })
  ]);

  const HOUSE_BEHAVIOR_CANDIDATES = Object.freeze([
    Object.freeze({
      id: "B01",
      tags: Object.freeze(["detail_finish", "preempt_rule"]),
      text: "終わりの定義を揃えたいので、シンクの水滴や拭き残しまで確認しやすいです。"
    }),
    Object.freeze({
      id: "B02",
      tags: Object.freeze(["detail_finish"]),
      text: "床の髪の毛を見つけると後回しにしづらく、その場でコロコロを取りに行きやすいです。"
    }),
    Object.freeze({
      id: "B03",
      tags: Object.freeze(["detail_finish", "role_clear"]),
      text: "排水口やフィルターの変化に先に気づくので、担当を決めてから動きたくなりやすいです。"
    }),
    Object.freeze({
      id: "B04",
      tags: Object.freeze(["preempt_rule"]),
      text: "在庫切れを避けたいので、洗剤とトイペは残り一つの時点で補充しやすいです。"
    }),
    Object.freeze({
      id: "B05",
      tags: Object.freeze(["preempt_rule", "role_clear"]),
      text: "ゴミ袋は7割で結ぶルールを作ると動きやすく、例外は後で相談しやすいです。"
    }),
    Object.freeze({
      id: "B06",
      tags: Object.freeze(["flex_batch", "big_picture"]),
      text: "細かい片づけは後でまとめる前提で、目立つ散らかりから一気に片づけやすいです。"
    }),
    Object.freeze({
      id: "B07",
      tags: Object.freeze(["flex_batch"]),
      text: "洗濯は回し始めが早い一方で、畳む工程だけは夜にまとめて進めやすいです。"
    }),
    Object.freeze({
      id: "B08",
      tags: Object.freeze(["flex_batch", "start_fast"]),
      text: "帰宅直後は動線を優先するので、袋や箱の処理は食後にまとめてやりやすいです。"
    }),
    Object.freeze({
      id: "B09",
      tags: Object.freeze(["big_picture", "role_clear"]),
      text: "見た目より手順を優先しやすく、作業順が決まると片づけが一気に進みやすいです。"
    }),
    Object.freeze({
      id: "B10",
      tags: Object.freeze(["tone_buffer"]),
      text: "指摘するときは言い方を整えたいので、気づいても一拍置いてから伝えやすいです。"
    }),
    Object.freeze({
      id: "B11",
      tags: Object.freeze(["tone_buffer", "detail_finish"]),
      text: "汚れに気づいても空気を見て声をかけるため、掃除の開始が少し遅れやすいです。"
    }),
    Object.freeze({
      id: "B12",
      tags: Object.freeze(["role_clear"]),
      text: "役割が曖昧なまま進むと止まりやすいので、誰が捨てるかを先に決めたくなりやすいです。"
    }),
    Object.freeze({
      id: "B13",
      tags: Object.freeze(["role_clear", "preempt_rule"]),
      text: "家事の担当表があると安定しやすく、終わった印を残して次へ回しやすいです。"
    }),
    Object.freeze({
      id: "B14",
      tags: Object.freeze(["big_picture", "flex_batch"]),
      text: "都度対応より週末にまとめる方が合うので、平日は一時置きが増えやすいです。"
    }),
    Object.freeze({
      id: "B15",
      tags: Object.freeze(["detail_finish", "quiet_track"]),
      text: "音の少ない時間に細部を整えたいので、就寝前に水回りを仕上げやすいです。"
    }),
    Object.freeze({
      id: "B16",
      tags: Object.freeze(["start_fast", "role_clear"]),
      text: "気づいた瞬間に手を出しやすいので、途中でもゴミを見つけると先に結びやすいです。"
    }),
    Object.freeze({
      id: "B17",
      tags: Object.freeze(["preempt_rule", "quiet_track"]),
      text: "在庫メモを静かに更新しておき、買い物前に不足だけ拾って戻しやすいです。"
    }),
    Object.freeze({
      id: "B18",
      tags: Object.freeze(["flex_batch", "quiet_track"]),
      text: "「あとでまとめてやる」が悪意なく出やすいので、締切を言葉にすると安定しやすいです。"
    }),
    Object.freeze({
      id: "B19",
      tags: Object.freeze(["detail_finish"]),
      text: "タオルの湿りや匂いに気づきやすく、交換日を決めておくと回しやすいです。"
    }),
    Object.freeze({
      id: "B20",
      tags: Object.freeze(["big_picture"]),
      text: "掃除機より先に床の物をどける流れを作ると、全体を短時間で整えやすいです。"
    }),
    Object.freeze({
      id: "B21",
      tags: Object.freeze(["role_clear", "start_fast"]),
      text: "食器は担当を分けると迷いが減るので、洗う人と拭く人を固定しやすいです。"
    }),
    Object.freeze({
      id: "B22",
      tags: Object.freeze(["tone_buffer", "flex_batch"]),
      text: "その場で強く言わずに様子を見るため、不満はメモで整理してから話しやすいです。"
    }),
    Object.freeze({
      id: "B23",
      tags: Object.freeze(["preempt_rule", "detail_finish"]),
      text: "生ごみのにおいを残したくないので、量が少なくても夜に口を結びやすいです。"
    }),
    Object.freeze({
      id: "B24",
      tags: Object.freeze(["flex_batch", "big_picture"]),
      text: "見える場所を先に整える癖があり、見えない場所は週末にまとめて触りやすいです。"
    })
  ]);

  function pushUnique(target, value) {
    if (!target.includes(value)) {
      target.push(value);
    }
  }

  function buildHouseTags(axes) {
    const tags = [];
    if (axes.SN === "S") {
      pushUnique(tags, "detail_finish");
    } else {
      pushUnique(tags, "big_picture");
    }

    if (axes.JP === "J") {
      pushUnique(tags, "preempt_rule");
    } else {
      pushUnique(tags, "flex_batch");
    }

    if (axes.TF === "T") {
      pushUnique(tags, "role_clear");
    } else {
      pushUnique(tags, "tone_buffer");
    }

    if (axes.EI === "E") {
      pushUnique(tags, "start_fast");
    } else {
      pushUnique(tags, "quiet_track");
    }

    return tags;
  }

  function scoreBehavior(candidate, tags) {
    let score = 0;
    for (let i = 0; i < candidate.tags.length; i += 1) {
      if (tags.includes(candidate.tags[i])) {
        score += 1;
      }
    }
    return score;
  }

  function pickBehaviorCandidate(rng, tags, excludedId) {
    const scored = HOUSE_BEHAVIOR_CANDIDATES.map(function mapCandidate(candidate) {
      return {
        candidate: candidate,
        score: scoreBehavior(candidate, tags)
      };
    });

    scored.sort(function sortScore(a, b) {
      return b.score - a.score;
    });

    const topScore = scored[0] ? scored[0].score : 0;
    let pool = scored
      .filter(function filterTop(item) {
        return item.score === topScore;
      })
      .map(function mapTop(item) {
        return item.candidate;
      });

    if (!pool.length || topScore === 0) {
      pool = HOUSE_BEHAVIOR_CANDIDATES.slice();
    }

    if (excludedId) {
      const withoutExcluded = pool.filter(function filterExcluded(candidate) {
        return candidate.id !== excludedId;
      });
      if (withoutExcluded.length) {
        pool = withoutExcluded;
      }
    }

    return pickOne(rng, pool);
  }

  function buildHouseholdBlocks(axesA, axesB, rng) {
    const accident = pickOne(rng, HOUSE_ACCIDENT_PATTERNS);
    const tagsA = buildHouseTags(axesA);
    const tagsB = buildHouseTags(axesB);
    const behaviorA = pickBehaviorCandidate(rng, tagsA, "");
    const behaviorB = pickBehaviorCandidate(rng, tagsB, behaviorA.id);

    return {
      tagsA: tagsA,
      tagsB: tagsB,
      accident: {
        first: accident.first,
        second: accident.second
      },
      formation: {
        name: "司令塔×実行型",
        commander: "司令塔：気づく・決める担当です",
        executor: "実行：迷わず片づける担当です",
        behaviorHeading: "家事のクセは、こう出やすいです",
        behaviorA: behaviorA.text,
        behaviorB: behaviorB.text,
        tonightRule: "今夜は「完了条件」を1つだけ決めてください（例：ゴミは7割で結びます）"
      }
    };
  }

  function normalizeUser(user) {
    return {
      name: String(user.name || "").trim().slice(0, 10),
      mbti: String(user.mbti || "").trim().toUpperCase()
    };
  }

  function buildDailyContext(userA, userB, date) {
    const d = date instanceof Date ? date : new Date();
    const safeA = normalizeUser(userA);
    const safeB = normalizeUser(userB);
    const dateKey = toDateKey(d);
    const seedInput = `${safeA.name}|${safeA.mbti}|${safeB.name}|${safeB.mbti}|${dateKey}`;
    return {
      dateKey: dateKey,
      seedInput: seedInput,
      seed: hashString(seedInput)
    };
  }

  function generateDiagnosis(payload) {
    const userA = normalizeUser(payload.a);
    const userB = normalizeUser(payload.b);
    const date = payload.dateKey
      ? new Date(`${payload.dateKey.slice(0, 4)}-${payload.dateKey.slice(4, 6)}-${payload.dateKey.slice(6, 8)}T00:00:00`)
      : new Date();
    const daily = buildDailyContext(userA, userB, date);
    const rng = createRng(daily.seed);
    const axesA = splitAxes(userA.mbti);
    const axesB = splitAxes(userB.mbti);
    const household = buildHouseholdBlocks(axesA, axesB, rng);

    return {
      seed: daily.seed,
      dateKey: daily.dateKey,
      pairText: `${userA.name}さん × ${userB.name}さん`,
      mbtiText: `${userA.mbti} × ${userB.mbti}`,
      nameA: userA.name,
      nameB: userB.name,
      blocks: {
        accident: household.accident,
        formation: household.formation
      },
      tags: {
        a: household.tagsA,
        b: household.tagsB
      }
    };
  }

  window.FingerOracleTemplates = Object.freeze({
    MBTI_TYPES: MBTI_TYPES,
    buildDailyContext: buildDailyContext,
    createRng: createRng,
    generateDiagnosis: generateDiagnosis
  });
})();
