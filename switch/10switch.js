let bahasa = "IN";
// Tulis kode switch statement di sini

switch (bahasa) {
    case `ID`:
        console.log(`Bahasa: indonesia`)
        console.log(`Selamat datang! Bagaimana kami dapat membantu Anda hari ini?`)
        break;
    case `EN`:
        console.log(`Language: English`)
        console.log(`Welcome! How can we help you today?`)
        break;
    case `JP`:
        console.log(`言語: 英語`)
        console.log(`ようこそ！本日はどのようなご用件でしょうか？`)
        break;
    case `KR`:
        console.log(`언어: 영어`)
        console.log(`환영합니다! 오늘 무엇을 도와드릴까요?`)
        break;

    default:
        console.log(`Language not supported.`)
        break;
}