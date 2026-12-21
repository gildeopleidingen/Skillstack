export type Tech = {
  slug: string;
  name: string;
};

export type track = {
  name: string
}

export type Quest = {
        uuid: string 
        name: string
        slug: string

        tracks: track[]
};
