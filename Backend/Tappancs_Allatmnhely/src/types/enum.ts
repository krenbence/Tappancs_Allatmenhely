//booleanhoz hasonloan kezelem
export enum ERang {
    Felhasznalo = 'Felhasználó',
    Admin = 'Admin'
};

//booleanhoz hasonloan kezelem
export enum EKerelem {
    Leadas = 'Leadás',
    Orokbefogadas = 'Örökbefogadas'
};

//az alap állapot az hogy orokbefogadható ezert 0, de elötte le kell adnija valakinek és aztan örökbefogadni
export enum EStatusz {
    Leadasban = 'Leadásban',
    Orokbefogadhato = 'Örökbefogadható',
    Orokbefogadasban ='Örökbefogadásban'
};

export enum EMeret {
    Kicsi = 'Kicsi',//35cm alatt kicsinek számít egy kutya
    Kozepes = 'Közepes',//35-60 cm-ig kozepes számít egy kutya
    Nagy = 'Nagy'//60cm-től nagynak
}

export enum EFaj {
    Kutya = "Kutya",
    Macska = "Macska",
    Nyul = "Nyúl",
    Tengerimalac = "Tengerimalac"
};

//booleanhoz hasonloan kezelem
export enum EIvar {
    Nosteny = "Nőstény",
    Him = "Hím"
};

//Hibakezelesek és visszatérések miatt
export enum EStatusCode {
    OK = 200,
    Created = 201,
    Accepted = 202,
    NoContent = 204,

    NotModified = 304,

    BadRequest = 400,
    Unauthorized = 401,
    Forbidden = 403,
    NotFound = 404,

    ServerError = 500
};