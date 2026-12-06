//booleanhoz hasonloan kezelem
export enum ERang {
    Felhasznalo = 0,
    Admin = 1
};

//booleanhoz hasonloan kezelem
export enum EKerelem {
    Leadas = 0,
    Orokbefogadas = 1
};

//az alap állapot az hogy orokbefogadható ezert 0, de elötte le kell adnija valakinek és aztan örökbefogadni
export enum EStatusz {
    Leadasban = -1,
    Orokbefogadhato = 0,
    Orokbefogadasban = 1
};

export enum EMeret {
    Kicsi = 1,//35cm alatt kicsinek számít egy kutya
    Kozepes = 2,//35-60 cm-ig kozepes számít egy kutya
    Nagy = 3//60cm-től nagynak
}

export enum EFaj {
    Kutya = 1,
    Macska = 2,
    Nyul = 3,
    Tengerimalac = 4
};

//booleanhoz hasonloan kezelem
export enum EIvar {
    Nosteny = 0,
    Him = 1
};

//Hibakezelesek és visszatérések miatt
export enum EStatusCode {
    Success = 200,
    Created = 201,
    Accepted = 202,
    NoContent = 204,

    NotModified = 304,

    BadRequest = 400,
    Unauthorized = 401,
    NotFound = 404,

    ServerError = 500
};