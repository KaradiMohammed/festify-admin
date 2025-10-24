export type Artist = {
  listeners: number;
  imageUrl: string;
  id: number;
  name: string;
  genres: string[];
  country: string;
  totalFestivals: number;
  status: "Activo" | "Borrador";
};


export type CreateArtistRequest = {
  name: string;
  genres: string[];
  country: string;
  listeners: number;
  status: "Activo" | "Borrador";
  bio: string;
};
 export type createArtistrequest = {
  name : String;

  genres: string [];
  COUNTRY : string;
  listerners : NumberConstructor;
  status : "Activo" |"Borrador";
  bio : String;
 }
