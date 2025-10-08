package Poste.Poste_formation.model;

import jakarta.persistence.*;

import java.io.Serializable;
import java.sql.Date;
@Entity
public class user implements Serializable {

    @Id
    private int id;
    private String nom;
    private String prenom;
    private String email;
    private int telephone;
    private String departement;
    private String CV;
    private Date date_naissance;
    private String niveau;
    private String specialite;
    private String role;
    private String password;


    public user(
            String nom, String prenom, String email, int telephone,
            String departement, String CV, Date dateNaissance, String niveau,
            String specialite, String role, String password
            )
    {
     this.nom = nom;this.prenom = prenom;this.email = email;
     this.telephone = telephone;this.departement = departement;this.CV = CV;
     this.date_naissance = dateNaissance;this.niveau = niveau;
     this.specialite = specialite;this.role = role;this.password = password;
    }
    public user(){}


    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public Date getDate_naissance() {
        return date_naissance;
    }

    public String getDepartement() {
        return departement;
    }

    public int getTelephone() {
        return telephone;
    }

    public String getCV() {
        return CV;
    }

    public String getEmail() {
        return email;
    }

    public String getNiveau() {
        return niveau;
    }

    public String getNom() {
        return nom;
    }

    public String getPassword() {
        return password;
    }

    public String getPrenom() {
        return prenom;
    }

    public String getRole() {
        return role;
    }

    public String getSpecialite() {
        return specialite;
    }

    public void setCV(String CV) {
        this.CV = CV;
    }

    public void setDate_naissance(Date date_naissance) {
        this.date_naissance = date_naissance;
    }

    public void setDepartement(String departement) {
        this.departement = departement;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public void setNiveau(String niveau) {
        this.niveau = niveau;
    }

    public void setNom(String nom) {
        this.nom = nom;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public void setPrenom(String prenom) {
        this.prenom = prenom;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public void setSpecialite(String specialite) {
        this.specialite = specialite;
    }

    public void setTelephone(int telephone) {
        this.telephone = telephone;
    }

    @Override
    public String toString() {
        return "user{" +
                "id=" + id +
                ", nom='" + nom + '\'' +
                ", prenom='" + prenom + '\'' +
                ", email='" + email + '\'' +
                ", telephone=" + telephone +
                ", departement=" + departement +
                ", CV='" + CV + '\'' +
                ", dateNaissance=" + date_naissance +
                ", niveau='" + niveau + '\'' +
                ", specialite='" + specialite + '\'' +
                ", role='" + role + '\'' +
                ", password='" + password + '\'' +
                '}';
    }
}
