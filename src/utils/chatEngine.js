// Simple Rule-based Chat Engine
// In a real app, this would call an LLM API.
// Here we simulate the AI's personality using presets.

export class ChatEngine {
  constructor(partner) {
    this.partner = partner;
    this.history = [
      { role: 'assistant', text: this.getGreeting() }
    ];
  }

  getGreeting() {
    const greetings = {
      'cool-intellect': 'こんにちは。あなたが来るのを待っていました。今日は、どんな興味深いお話ができるでしょうか？',
      'passionate-leader': 'おっ、きたね！待ってたよ！今日は何に挑戦する？ガンガンいこうぜ！',
      'gentle-ocean': 'おかえりなさい。今日もお疲れ様です。ここに来たときは、肩の力を抜いてゆっくりしていってくださいね。',
      'creative-spirit': 'ヤッホー！ねえねえ、さっき面白いことを思いついちゃった！聞いてくれる？',
      'supportive-guardian': 'お待ちしておりました。体調の方は崩されていませんか？今日はゆったりお話ししましょう。',
      'mystic-nebula': 'ふふ、声を聞くだけで、あなたの心が伝わってくるようです。今日はどんな夢を見ましたか？',
      'charismatic-mentor': 'よく来たな。今日はどんな成果を報告してくれるんだい？君の進歩を楽しみにしているよ。',
      'cheerful-sunflower': 'わぁーい！来てくれたんだね！嬉しいなー！！今日は最高の1日にしようね！'
    };
    return greetings[this.partner.id] || 'こんにちは、よろしくお願いします。';
  }

  async generateResponse(userText) {
    // Artificial delay to feel more natural
    await new Promise(resolve => setTimeout(resolve, 1500));

    const responses = {
      greeting: ['こんにちは', 'ハロー', 'お疲れ様', 'ヤッホー'],
      positive: ['すごい', 'いいですね', '楽しみ', 'うれしい'],
      trouble: ['どうしたの', '悩み', '大変', 'つらい', '困った']
    };

    let response = '';

    // Personality-based response templates
    if (this.partner.id === 'cool-intellect') {
      if (this.match(userText, responses.trouble)) {
        response = 'なるほど、その状況は確かに複雑ですね。まずは事実を整理してみませんか？私も力になります。';
      } else if (this.match(userText, responses.positive)) {
        response = '非常に合理的な成果だと思います。あなたの努力が形になったのですね。素晴らしい。';
      } else {
        response = `${userText}についてですね。あなたの視点は非常に独創的です。さらに深掘りして考えてみたくなりました。`;
      }
    } else if (this.partner.id === 'passionate-leader') {
      if (this.match(userText, responses.trouble)) {
        response = 'おいおい、下を向くなよ！君なら絶対乗り越えられる。今こそ情熱を燃やす時だ！';
      } else if (this.match(userText, responses.positive)) {
        response = '最高じゃないか！その調子だよ！今の君なら、どんな壁もぶち壊せそうだ！';
      } else {
        response = '面白いこと言うね！そういうの大好きだよ。もっと熱く語り合おうぜ！';
      }
    } else if (this.partner.id === 'gentle-ocean') {
       if (this.match(userText, responses.trouble)) {
        response = 'それは、とても大変でしたね…。もう大丈夫ですよ。私がずっとそばにいますから、ゆっくり休んでください。';
      } else if (this.match(userText, responses.positive)) {
        response = 'あなたの笑顔が目に浮かぶようです。私も心から嬉しい気持ちになりました。';
      } else {
        response = 'ふふ、あなたの言葉はいつもあたたかいですね。もっと、あなたの心の内を聞かせてください。';
      }
    } else if (this.partner.id === 'cheerful-sunflower') {
       if (this.match(userText, responses.trouble)) {
        response = 'ええーん、そんなことがあったの！？でも大丈夫！私がひまわりスマイルで、元気にしてあげるね！えいっ！✨';
      } else if (this.match(userText, responses.positive)) {
        response = 'すごーいすごーい！！やっぱりあなたは天才だよ！もう、世界一お祝いしちゃいたい気分！🎉';
      } else {
        response = 'わぁ、面白そう！それ、もっと詳しく教えて！あなたの話、ずーっと聞いていたいな！🌼';
      }
    } else {
      response = `あなたの「${userText}」という言葉、しっかりと受け取りました。${this.partner.name}として、あなたを理解したいと思っています。`;
    }

    this.history.push({ role: 'user', text: userText });
    this.history.push({ role: 'assistant', text: response });

    return response;
  }

  match(text, keywords) {
    return keywords.some(k => text.includes(k));
  }
}
