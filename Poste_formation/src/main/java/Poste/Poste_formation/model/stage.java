package Poste.Poste_formation.model;

import jakarta.persistence.Entity;
import jakarta.persistence.ForeignKey;
import jakarta.persistence.Id;

import java.io.Serializable;
import java.sql.Date;
@Entity
public class stage implements Serializable {
    @Id
    private int id;
    private String description;
    private String theme;
    private String type;
    private String sujet;
    private String duree;
    private Date datedebut;
    private Date datefin;
    private int fkUser;

    public stage() {}
    public stage(String description, String theme, String type
            , String sujet, String duree, Date datedebut, Date datefin
            , int fkUser)
    {
       this.description = description;
       this.theme = theme;
       this.type = type;
       this.sujet = sujet;
       this.duree = duree;
       this.datedebut = datedebut;
       this.datefin = datefin;
       this.fkUser = fkUser;
    }

    public int getId() {
        return id;
    }

    public String getDescription() {
        return description;
    }

    public Date getDatedebut() {
        return datedebut;
    }

    public Date getDatefin() {
        return datefin;
    }

    public int getfkUser() {
        return fkUser;
    }

    public String getDuree() {
        return duree;
    }

    public String getSujet() {
        return sujet;
    }

    public String getTheme() {
        return theme;
    }

    public String getType() {
        return type;
    }

    public void setId(int id) {
        this.id = id;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public void setDatedebut(Date datedebut) {
        this.datedebut = datedebut;
    }

    public void setDatefin(Date datefin) {
        this.datefin = datefin;
    }

    public void setDuree(String duree) {
        this.duree = duree;
    }

    public void setfkUser(int fkUser) {
        this.fkUser = fkUser;
    }

    public void setSujet(String sujet) {
        this.sujet = sujet;
    }

    public void setTheme(String theme) {
        this.theme = theme;
    }

    public void setType(String type) {
        this.type = type;
    }

    @Override
    public String toString() {
        return "stage{" +
                "id=" + id +
                ", description='" + description + '\'' +
                ", theme='" + theme + '\'' +
                ", type='" + type + '\'' +
                ", sujet='" + sujet + '\'' +
                ", duree='" + duree + '\'' +
                ", datedebut=" + datedebut +
                ", datefin=" + datefin +
                ", fkUser=" + fkUser +
                '}';
    }
}
