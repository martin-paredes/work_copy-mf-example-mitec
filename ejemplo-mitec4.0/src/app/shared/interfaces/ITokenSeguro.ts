export interface ITokenSeguro {
    meta:    Meta;
    jsonapi: Jsonapi;
    links:   Links;
}

export interface Jsonapi {
    version: string;
}

export interface Links {
    self: string;
}

export interface Meta {
    token: string;
}
