package Poste.Poste_formation.repo;

import Poste.Poste_formation.model.demande;
import Poste.Poste_formation.model.stage;
import Poste.Poste_formation.model.user;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface stageRepo extends JpaRepository<stage, Integer> {

    void deleteStageById(int id);

    stage findStageById(int id);

    List<stage> findByFkUser(int fkUser);


}
