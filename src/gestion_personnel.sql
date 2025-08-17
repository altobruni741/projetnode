CREATE DATABASE gestion_personnel;

USE gestion_personnel;

CREATE TABLE personnel (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(50),
  prenom VARCHAR(50),
  poste VARCHAR(50),
  dept VARCHAR(50),
  date_embauche DATE
);

CREATE TABLE conges (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(50),
  debut DATE,
  fin DATE,
  type VARCHAR(50)
);

CREATE TABLE evaluations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(50),
  type_eval VARCHAR(50)
);
