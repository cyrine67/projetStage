package Poste.Poste_formation.repo;

import Poste.Poste_formation.model.demande;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface demandeRepo extends JpaRepository<demande, Integer> {

    void deleteDemandeById(int id);

    demande findDemandeById(int id);

    List<demande> findAllByFkUser(int fkUser);

    List<demande> findAllByFkStage(int fkStage);

}
