// LINKS DAS PLATAFORMAS
const streamingLinks = {
    spotify: "https://open.spotify.com/intl-pt/artist/7k3WU0Vkb1IM9jrsfUuqZR",
    appleMusic: "https://music.apple.com/us/artist/rcosta/6842973615",
    youtubeMusic: "https://www.youtube.com/channel/UC2soE0ZM0HOHS398SE5RQ3A",
    deezer: "https://www.deezer.com/us/artist/342115991"
};

// SELECIONA OS BOTÕES
const platformButtons = document.querySelectorAll(".platform-button");

// REDIRECIONAMENTO
platformButtons.forEach((button, index) => {

    const platforms = [
        streamingLinks.spotify,
        streamingLinks.appleMusic,
        streamingLinks.youtubeMusic,
        streamingLinks.deezer
    ];

    button.href = platforms[index];

});