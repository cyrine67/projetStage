package Poste.Poste_formation.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import java.io.Serializable;

@Entity
public class demande implements Serializable {
    @Id
    private int id;
    private int fkStage;
    private int fkUser;
    private String etat;

    public demande() {}

    public demande(int fkStage, int fkUser, String etat) {
        this.fkStage = fkStage;
        this.fkUser = fkUser;
        this.etat = etat;
    }

    public int getId() {
        return id;
    }

    public int getFkUser() {
        return fkUser;
    }

    public int getFkStage() {
        return fkStage;
    }

    public String getEtat() {
        return etat;
    }

    public void setId(int id) {
        this.id = id;
    }

    public void setFkUser(int fkUser) {
        this.fkUser = fkUser;
    }

    public void setFkStage(int fkStage) {
        this.fkStage = fkStage;
    }

    public void setEtat(String etat) {
        this.etat = etat;
    }

    @Override
    public String toString() {
        return "demande{" +
                "id=" + id +
                ", fkStage=" + fkStage +
                ", fkUser=" + fkUser +
                ", etat='" + etat + '\'' +
                '}';
    }
}
