export type SongMetadata = {
  albumName: string;
  artworkUrl: string;
  previewUrl: string;
};

export type ItunesTrack = {
  trackId?: number;
  trackName?: string;
  artistName?: string;
  collectionName?: string;
  artworkUrl100?: string;
  previewUrl?: string;
};

export const getHighResArtwork = (url: string): string =>
  url.replace(/\d+x\d+bb/, '300x300bb');

// NOTE: do not add `media=music` here. With an iPhone/iPad user agent Apple answers
// `media=music` searches with a 301 redirect to `musics://…` (the Music app), which
// fetch() cannot follow — so the song search silently returned nothing on iOS.
export const buildItunesSearchUrl = (term: string, limit: number): string =>
  `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=song&limit=${limit}`;

export const fetchSongMetadata = async (title: string, artist: string): Promise<SongMetadata | null> => {
  const query = `${title} ${artist}`.trim();
  if (!query) return null;

  try {
    const response = await fetch(buildItunesSearchUrl(query, 1));

    if (!response.ok) return null;

    const data: { results?: ItunesTrack[] } = await response.json();
    const item = data.results?.[0];
    if (!item) return null;

    return {
      albumName: item.collectionName || 'Unknown Album',
      artworkUrl: item.artworkUrl100 ? getHighResArtwork(item.artworkUrl100) : '',
      previewUrl: item.previewUrl || '',
    };
  } catch {
    return null;
  }
};
