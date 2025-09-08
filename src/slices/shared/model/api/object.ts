export type APIObjectResponse = {
  info: {
    totalrecordsperquery: number;
    totalrecords: number;
    pages: number;
    page: number;
    next: string;
    responsetime: `${number} ms`;
  };
  records: APIObjectRecord[];
};

export type APIObjectCriteria = {
  q?: string;
  size?: number;
  page?: number;
  sort?: string;
  sortorder?: "asc" | "desc";
  fields?: string;
  id?: string;
  hasimage?: 0 | 1;
  century?: string;
  classification?: string;
  color?: string;
  culture?: string;
  exhibition?: string;
  gallery?: string;
  group?: string;
  keyword?: string;
  medium?: string;
  objectnumber?: number;
  period?: string;
  person?: string;
  place?: string;
  publication?: string;
  relatedto?: string;
  support?: string;
  technique?: string;
  title?: string;
  exact_title?: string;
  worktype?: string;
  yearmade?: number;
};

export type APIObjectPerson = {
  birthplace: string | null;
  name: string;
  prefix: string | null;
  personid: number;
  role: string;
  displayorder: number;
  culture: string | null;
  displaydate: string | null;
  deathplace: string | null;
  displayname: string;
};

export type APIObjectImage = {
  date: string;
  copyright: string;
  imageid: number;
  idsid: number;
  format: string;
  description: string | null;
  technique: string | null;
  renditionnumber: string;
  displayorder: number;
  baseimageurl: string;
  alttext: string | null;
  width: number;
  publiccaption: string | null;
  iiifbaseuri: string;
  height: number;
};

export type APIObjectRecord = {
  title: string;
  accessionyear: string | null;
  technique: string | null;
  mediacount: number;
  totalpageviews: number;
  groupcount: number;
  people: APIObjectPerson[];
  objectnumber: string;
  objectid: number;
  colorcount: number;
  lastupdate: string;
  rank: number;
  imagecount: number;
  description: string | null;
  dateoflastpageview: string;
  dateoffirstpageview: string;
  primaryimageurl: string;
  images: APIObjectImage[];
  classification?: string;
  culture?: string;
};
