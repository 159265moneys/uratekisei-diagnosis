/* 裏適性診断 — original entertainment questionnaire. See docs/diagnosis.md. */
(() => {
  'use strict';

  const dimensions = [
    { id: 'focus', name: '判断の起点', positive: '課題から考える', negative: '人から考える', positiveCode: 'Q', negativeCode: 'H' },
    { id: 'change', name: '力を発揮する場', positive: '変化をつくる', negative: '継続を支える', positiveCode: 'X', negativeCode: 'K' },
    { id: 'lead', name: 'チームでの役割', positive: '方向を決める', negative: '実現を支える', positiveCode: 'L', negativeCode: 'S' },
    { id: 'plan', name: '進め方', positive: '道筋を描く', negative: '動いて整える', positiveCode: 'P', negativeCode: 'A' }
  ];

  const questions = [
    { id: 1, text: '相談されると、気持ちを聞くより先に解決策が浮かぶ。', axis: 'focus', reverse: false },
    { id: 2, text: 'やり方が決まっていない仕事ほど、少し燃える。', axis: 'change', reverse: false },
    { id: 3, text: '誰も決めない時間が続くと、自分が決めたくなる。', axis: 'lead', reverse: false },
    { id: 4, text: '動き出す前に、全体の道筋を描いておきたい。', axis: 'plan', reverse: false },
    { id: 5, text: '正しい案でも、誰かが納得していないと進めづらい。', axis: 'focus', reverse: true },
    { id: 6, text: '新しい方法を試すより、今のやり方を磨きたい。', axis: 'change', reverse: true },
    { id: 7, text: '前に立つより、誰かが動きやすい状態をつくりたい。', axis: 'lead', reverse: true },
    { id: 8, text: '考え込むより、小さく動いて確かめることが多い。', axis: 'plan', reverse: true },
    { id: 9, text: '会議が長引くと、論点を整理したくなる。', axis: 'focus', reverse: false },
    { id: 10, text: '前例がなくても、よくなりそうなら試してみる。', axis: 'change', reverse: false },
    { id: 11, text: 'チームの役割分担は、自分から提案することが多い。', axis: 'lead', reverse: false },
    { id: 12, text: '急な依頼でも、まず段取りと優先順位を決める。', axis: 'plan', reverse: false },
    { id: 13, text: '成果が同じなら、人間関係のよい進め方を選ぶ。', axis: 'focus', reverse: true },
    { id: 14, text: '毎回条件が変わるより、見通しの立つ仕事が好きだ。', axis: 'change', reverse: true },
    { id: 15, text: '方向を決める役より、決まった方向を形にする役が好きだ。', axis: 'lead', reverse: true },
    { id: 16, text: '細かく計画するより、その場の変化に合わせる方が得意だ。', axis: 'plan', reverse: true },
    { id: 17, text: '提案を決めるときは、共感より根拠を重視する。', axis: 'focus', reverse: false },
    { id: 18, text: 'うまく回っている仕事にも、別のやり方を考える。', axis: 'change', reverse: false },
    { id: 19, text: '意見が割れたとき、最終判断を引き受けられる。', axis: 'lead', reverse: false },
    { id: 20, text: '締切前に頑張るより、早めに余裕をつくっておきたい。', axis: 'plan', reverse: false }
  ];

  const factionInfo = {
    '潜行班': { color: '#A99BEC', label: '見えない課題に、切り込む。' },
    '守備班': { color: '#7EBBEA', label: 'いつもの安心を、つくる。' },
    '情報班': { color: '#E8BA62', label: '人を読み、流れを変える。' },
    '共創班': { color: '#86C9A3', label: '人と組織を、育てる。' }
  };

  const definitions = [
    {
      id: 0, code: 'QXSP', name: 'ぺこぺこ無双', faction: '潜行班', tagline: '腰は低いが、スペックは高い。',
      description: '会議では一歩引くのに、誰も気づかなかった穴は見逃さない。静かに考えた解決策が、最後にチームを救います。',
      strengths: ['観察力', '構造化', '改善の発想'], suitableEnvironment: ['考える時間がある', '改善提案が届く', '成果で評価される'],
      careers: ['業務改善', 'データ分析', '事業企画'], salary: [460, 720],
      blindspot: '実績まで謙遜すると、誰の成果か伝わらない。'
    },
    {
      id: 1, code: 'QXSA', name: '不憫な忠犬', faction: '潜行班', tagline: '能力は一軍。扱いは雑。',
      description: '説明不足の依頼でも、自分で穴を埋めて完遂する。頼れる実力者だからこそ、情報も権限も渡してくれる上司が必要です。',
      strengths: ['実行力', '問題解決', '責任感'], suitableEnvironment: ['背景が共有される', '裁量がある', '負担を分担できる'],
      careers: ['プロジェクト推進', '品質改善', '技術サポート'], salary: [430, 680],
      blindspot: '黙って引き受けると、できる量まで誤解される。'
    },
    {
      id: 2, code: 'QXLP', name: 'おかん司令官', faction: '潜行班', tagline: '相談したつもりが、配置が決まった。',
      description: '人と課題を見渡して、次の一手を組み立てる。迷っているチームを前に進める力は、判断を任される場所で活きます。',
      strengths: ['全体把握', '意思決定', '役割設計'], suitableEnvironment: ['決定権がある', '目標が明確', '挑戦を任される'],
      careers: ['プロジェクト管理', '事業推進', '運営責任者'], salary: [520, 820],
      blindspot: '答えが見えていても、相手には説明の時間がいる。'
    },
    {
      id: 3, code: 'QXLA', name: 'にこにこ曲者', faction: '潜行班', tagline: 'その笑顔、何手先まで読んでる？',
      description: '場の変化を読みながら、使える手をその場で組み替える。柔らかい物腰の裏に、案件を動かすしたたかな実行力があります。',
      strengths: ['交渉の工夫', '即応力', '突破力'], suitableEnvironment: ['手段を選べる', '変化が多い', '決裁が速い'],
      careers: ['法人営業', '新規事業開発', '渉外'], salary: [480, 780],
      blindspot: '自分だけが見えている段取りは、周囲に共有したい。'
    },
    {
      id: 4, code: 'QKLA', name: 'ローマの番長', faction: '守備班', tagline: '圧で始まり、面倒見で終わる。',
      description: '問題が起きると前に出て、判断も責任も引き受ける。頼もしさを発揮するには、責任と同じだけの権限が欠かせません。',
      strengths: ['決断力', '現場統率', '危機対応'], suitableEnvironment: ['権限が明確', '責任範囲が適切', '現場の声が届く'],
      careers: ['営業管理', '拠点運営', '顧客対応の統括'], salary: [500, 780],
      blindspot: '助けたい気持ちが、強すぎる言い方になることも。'
    },
    {
      id: 5, code: 'QKSA', name: 'もちもち密偵', faction: '守備班', tagline: 'もちもちしてる間に、全部終わってる。',
      description: '必要なものと困りごとに、頼まれる前から気づいてしまう。その段取り力を「気が利く」の一言で終わらせない職場が似合います。',
      strengths: ['先回り', '手配力', '実務の精度'], suitableEnvironment: ['役割が明確', '改善が評価される', '負担を分担できる'],
      careers: ['物流企画', '営業支援', '総務・運営'], salary: [380, 600],
      blindspot: '先回りしすぎると、周囲が仕事の量に気づかない。'
    },
    {
      id: 6, code: 'QKSP', name: 'キーボード救援隊', faction: '守備班', tagline: 'その「困った」、検索前に解決済み。',
      description: '不具合を追いかけ、原因をほどき、再発しない仕組みをつくる。目立たない改善に、きちんと時間を使える環境で力を発揮します。',
      strengths: ['原因分析', '仕組み化', '継続改善'], suitableEnvironment: ['専門性が尊重される', '改善時間がある', '相談窓口が整理されている'],
      careers: ['社内IT', '業務自動化', 'テクニカルサポート'], salary: [430, 720],
      blindspot: '解決を急ぐ前に、相手が何に困っているか確かめたい。'
    },
    {
      id: 7, code: 'QKLP', name: '潜入スーツ', faction: '守備班', tagline: '馴染んだころには、仕組みが変わってる。',
      description: '違う部署の事情をつかみ、全体が動く手順を設計する。顔の広さと段取りのよさが、部門をまたぐ仕事で効いてきます。',
      strengths: ['調整力', '計画設計', '運用管理'], suitableEnvironment: ['部門を横断できる', 'ルールを整えられる', '合意が記録される'],
      careers: ['導入プロジェクト管理', '業務設計', '営業企画'], salary: [460, 740],
      blindspot: '調整の上手さだけを理由に、何でも抱え込まない。'
    },
    {
      id: 8, code: 'HXLP', name: '三つ編み女帝', faction: '情報班', tagline: '声を荒げず、主導権をさらう。',
      description: '相手が求めているものを読み、互いに動ける着地点を描く。関係をつくる力と交渉の設計力を、両方使える仕事が向いています。',
      strengths: ['意図の把握', '交渉設計', '巻き込み力'], suitableEnvironment: ['長期の関係を築ける', '提案の裁量がある', '対話が評価される'],
      careers: ['提案営業', 'アライアンス', '事業開発'], salary: [500, 800],
      blindspot: '相手を読みすぎると、自分の希望が後回しになる。'
    },
    {
      id: 9, code: 'HXSP', name: '恋する影武者', faction: '情報班', tagline: '業務目標より、あの人の期待。',
      description: '信頼した人のためなら、見えないところまで準備できる。相性のよい上司や顧客と組むことで、普段以上の力が出るタイプです。',
      strengths: ['期待をくむ力', '準備力', '伴走力'], suitableEnvironment: ['信頼できる上司', '対話の時間がある', '貢献が伝わる'],
      careers: ['カスタマーサクセス', '秘書・経営支援', '顧客向け導入支援'], salary: [400, 650],
      blindspot: '誰かの期待と、自分の希望を時々分けて考えたい。'
    },
    {
      id: 10, code: 'HXLA', name: '即決の荒武者', faction: '情報班', tagline: '予定外が来た。やっと出番だ。',
      description: '空気と状況をすばやくつかみ、人を動かして立て直す。マニュアルの外に出る場面で、判断の速さが頼りにされます。',
      strengths: ['即興力', '行動力', '現場の巻き込み'], suitableEnvironment: ['判断が任される', '変化がある', '近くで相談できる'],
      careers: ['イベント制作', '店舗運営', '現場ディレクション'], salary: [400, 680],
      blindspot: '速く進めたあとは、決めた内容を記録に残したい。'
    },
    {
      id: 11, code: 'HXSA', name: '無言の仕事人', faction: '情報班', tagline: '説明は短い。仕上がりで黙らせる。',
      description: '相手の反応を見ながら手を動かし、求められる形へ近づける。会議の長さより、仕事の出来で評価される場所が合います。',
      strengths: ['実践力', '観察力', '仕上げの精度'], suitableEnvironment: ['手を動かす時間がある', '成果物で評価される', '専門性を深められる'],
      careers: ['制作・実装', '保守サービス', '技術インストラクター'], salary: [400, 700],
      blindspot: '途中経過を一言伝えるだけで、周囲はもっと安心する。'
    },
    {
      id: 12, code: 'HKLP', name: '砂漠のビッグパパ', faction: '共創班', tagline: '理念はでかい。身内愛はもっとでかい。',
      description: '何のために働くかを大切にし、人が育つ先まで考える。共感できる理念と、長く人に向き合える環境が原動力になります。',
      strengths: ['理念の共有', '育成', '長期視点'], suitableEnvironment: ['理念に共感できる', '人を育てられる', '長期の成果を見てもらえる'],
      careers: ['人材育成', '組織開発', '地域・事業の運営'], salary: [470, 760],
      blindspot: '大切な仲間にも、役割と期待を言葉で伝えたい。'
    },
    {
      id: 13, code: 'HKLA', name: '純白のツンデレ', faction: '共創班', tagline: '態度は塩。身内には甘い。',
      description: '仲間を守るためなら、厳しいこともきちんと言える。優しさを現実的な判断と行動に変えられる、組織の実務リーダーです。',
      strengths: ['実務判断', '責任感', '仲間への配慮'], suitableEnvironment: ['信頼関係がある', '判断基準が明確', '運営を任される'],
      careers: ['チーム運営', '営業管理', 'サービス企画'], salary: [450, 730],
      blindspot: '心配していることまで、厳しい顔で伝わってしまう。'
    },
    {
      id: 14, code: 'HKSP', name: '参謀じいや', faction: '共創班', tagline: 'あの人の無茶には、取扱説明書がある。',
      description: '人ごとの得意と苦手を知り、無理のない段取りへ翻訳する。派手な号令より、長く続く信頼と仕組みでチームを支えます。',
      strengths: ['調整力', '人の理解', '段取り'], suitableEnvironment: ['継続的に関われる', '準備が評価される', '相談しやすい関係がある'],
      careers: ['経営補佐', 'PMO', '人事・労務の運営'], salary: [420, 690],
      blindspot: '理解できることと、全部引き受けることは別。'
    },
    {
      id: 15, code: 'HKSA', name: 'コワモテ世話役', faction: '共創班', tagline: '愛想は省エネ。面倒見はフル稼働。',
      description: '困っている人がいると、言葉より先に手が動く。身近な相手の変化に気づく力は、現場を支え育てる仕事で活きます。',
      strengths: ['気づく力', '実務支援', '粘り強さ'], suitableEnvironment: ['顔が見えるチーム', '助け合える', '支援が評価される'],
      careers: ['現場教育', '拠点運営支援', 'カスタマーサポート'], salary: [360, 590],
      blindspot: '「大丈夫」の一言で、自分の疲れまで隠さない。'
    }
  ];

  const types = definitions.map(({ salary, ...type }) => ({
    ...type,
    color: factionInfo[type.faction].color,
    factionLabel: factionInfo[type.faction].label,
    salaryPreview: { min: salary[0], max: salary[1], unit: '万円', label: '参考年収', isSample: true },
    jobs: type.careers.slice(0, 2).map((title, i) => ({
      title,
      company: ['事業会社 A（サンプル）', '成長企業 B（サンプル）'][i],
      salary: `${salary[0] + i * 20}〜${salary[1] - i * 20}万円`,
      tags: i === 0 ? ['土日休み', '専門性を活かす'] : ['裁量あり', 'チームで働く'],
      isSample: true
    }))
  }));

  const data = { version: '1.0.0', questions, types, dimensions, factionInfo };
  const typeByCode = new Map(types.map(type => [type.code, type]));

  function score(answers) {
    if (!Array.isArray(answers) || answers.length !== questions.length) {
      throw new TypeError('20問すべてに回答してください。');
    }
    for (const value of answers) {
      if (!Number.isInteger(value) || value < -3 || value > 3) {
        throw new TypeError('回答は -3 から 3 の整数で指定してください。');
      }
    }
    const scores = Object.fromEntries(dimensions.map(axis => [axis.id, 0]));
    const firstNonzero = Object.fromEntries(dimensions.map(axis => [axis.id, 0]));
    questions.forEach((question, index) => {
      const value = answers[index] * (question.reverse ? -1 : 1);
      scores[question.axis] += value;
      if (firstNonzero[question.axis] === 0 && value !== 0) {
        firstNonzero[question.axis] = value;
      }
    });
    const code = dimensions.map(axis => {
      const sign = scores[axis.id] || firstNonzero[axis.id] || 1;
      return sign > 0 ? axis.positiveCode : axis.negativeCode;
    }).join('');
    return { type: typeByCode.get(code), scores, code };
  }

  globalThis.URA_DATA = data;
  globalThis.URA_SCORE = score;
})();
