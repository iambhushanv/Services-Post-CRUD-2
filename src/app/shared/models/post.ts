
export interface Ipost {
    title: string;
    content: string;
    id: string;
}

export interface Ires<T> {
    msg : string,
    data : T
}
