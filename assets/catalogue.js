const artistBase = new URL("../artists/", import.meta.url);

export const tracks = [
  {
    id: "night-window",
    artistId: "midnight",
    artist: "Midnight Collective",
    title: "Night Window",
    genre: "Ambient",
    duration: 31,
    exposure: 9,
  },
  {
    id: "salt-lines",
    artistId: "field",
    artist: "Field Notes",
    title: "Salt Lines",
    genre: "Instrumental",
    duration: 29,
    exposure: 33,
  },
  {
    id: "room-in-the-rain",
    artistId: "soft",
    artist: "Soft Static",
    title: "A Room in the Rain",
    genre: "Electronic",
    duration: 33,
    exposure: 18,
  },
].map((track) => {
  const directory = new URL(track.artistId + "/", artistBase);
  return {
    ...track,
    artistPage: new URL("index.html", directory).href,
    cover: new URL("cover.webp", directory).href,
    audio: new URL("track.mp3", directory).href,
  };
});

export function selectTracks({ genre, query, balance }) {
  const term = query.trim().toLocaleLowerCase("en-AU");
  const matches = tracks.filter((track) => {
    const text = [track.title, track.artist, track.genre].join(" ").toLocaleLowerCase("en-AU");
    return (!genre || track.genre === genre) && text.includes(term);
  });

  if (term || !balance) return matches;
  return matches.sort((first, second) => first.exposure - second.exposure);
}
