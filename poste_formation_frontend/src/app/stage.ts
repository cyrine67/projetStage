export interface stage{
    id: number;
    description: string;
    theme: string;
    type: string;
    sujet: string;
    duree: string;
    datedebut: Date;
    datefin: Date;
    fkUser: number;
}