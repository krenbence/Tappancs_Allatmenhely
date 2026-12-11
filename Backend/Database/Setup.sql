CREATE DATABASE IF NOT EXISTS Tappancs_Allatmenhely DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_hungarian_ci;
USE Tappancs_Allatmenhely;

CREATE TABLE Allat (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nev VARCHAR(50) NOT NULL CHECK (TRIM(nev) <> ''),
    statusz ENUM('Leadásban', 'Örökbefogadható', 'Örökbefogadásban') NOT NULL DEFAULT 'Örökbefogadható',
    ivar ENUM('Hím', 'Nőstény') NOT NULL,
    meret ENUM('Kicsi', 'Közepes', 'Nagy') NOT NULL,
    szuletett DATE NOT NULL CHECK (szuletett >= '1900-01-01'),
    leiras VARCHAR(500) NOT NULL CHECK (CHAR_LENGTH(TRIM(leiras)) >= 10),
    kep VARCHAR(500) DEFAULT NULL CHECK (kep IS NULL OR kep REGEXP '^(https?://|/).+\\.(jpg|jpeg|png|webp)$'),
    ivartalanitva BOOLEAN NOT NULL DEFAULT FALSE,
    chip VARCHAR(15) UNIQUE DEFAULT NULL CHECK (chip REGEXP '^[0-9]{15}$')
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

CREATE TABLE Felhasznalo (
    id INT AUTO_INCREMENT PRIMARY KEY,
    rang ENUM('Felhasználó','Admin') NOT NULL DEFAULT 'Felhasználó',
    vezeteknev VARCHAR(50) NOT NULL CHECK (TRIM(vezeteknev) <> ''),
    keresztnev VARCHAR(50) NOT NULL CHECK (TRIM(keresztnev) <> ''),
    email VARCHAR(255) NOT NULL UNIQUE CHECK (email REGEXP '^[^@]+@[^@]+\.[^@]+$'),
    telefonszam VARCHAR(15) NOT NULL UNIQUE CHECK (telefonszam REGEXP '^\\+?[0-9]{10,14}$'),
    szuletett DATE NOT NULL CHECK (szuletett >= '1900-01-01'),
    regisztralt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    jelszo VARCHAR(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

CREATE TABLE Oltas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nev VARCHAR(50) NOT NULL CHECK (TRIM(nev) <> ''),
    leiras VARCHAR(500) NOT NULL CHECK (CHAR_LENGTH(TRIM(leiras)) >= 10)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

CREATE TABLE Faj (
    id INT AUTO_INCREMENT PRIMARY KEY,
    faj ENUM("Kutya","Macska","Nyúl","Tengerimalac") NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

CREATE TABLE Fajta (
    id INT AUTO_INCREMENT PRIMARY KEY,
    fajId INT NOT NULL,
    fajta VARCHAR(50) NOT NULL CHECK (TRIM(fajta) <> ''),
    CONSTRAINT fk_fajId FOREIGN KEY (fajId) REFERENCES Faj(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

CREATE TABLE Kerelmek (
    id INT AUTO_INCREMENT PRIMARY KEY,
    felhasznaloId INT NOT NULL,
    allatId INT NOT NULL,
    kerelemTipusa ENUM('Leadás','Örökbefogadás') NOT NULL,
    CONSTRAINT fk_kerelem_felhasznaloId FOREIGN KEY (felhasznaloId) REFERENCES Felhasznalo(id),
    CONSTRAINT fk_kerelem_allatId FOREIGN KEY (allatId) REFERENCES Allat(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

CREATE TABLE Vedelmek (
    id INT AUTO_INCREMENT PRIMARY KEY,
    allatId INT NOT NULL,
    oltasId INT NOT NULL,
    CONSTRAINT fk_vedelem_allatId FOREIGN KEY (allatId) REFERENCES Allat(id),
    CONSTRAINT fk_vedelem_oltasId FOREIGN KEY (oltasId) REFERENCES Oltas(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

CREATE TABLE AllatFajtai (
    id INT AUTO_INCREMENT PRIMARY KEY,
    allatId INT NOT NULL,
    fajtaId INT NOT NULL,
    CONSTRAINT fk_af_allatId FOREIGN KEY (allatId) REFERENCES Allat(id),
    CONSTRAINT fk_af_fajtaId FOREIGN KEY (fajtaId) REFERENCES Fajta(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;