package Poste.Poste_formation.service;

import Poste.Poste_formation.model.demande;
import Poste.Poste_formation.repo.stageRepo;
import Poste.Poste_formation.model.stage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class stageService {
    private final stageRepo stageRepo;

    @Autowired
    public stageService(stageRepo stageRepo) {
        this.stageRepo = stageRepo;
    }


    public stage addstage(stage stage) {
        return stageRepo.save(stage);
    }

    public List<stage> findAllstage()
    {
        return stageRepo.findAll();
    }

    public List<stage> findByFkUser(int fk_user)
    {
        return stageRepo.findByFkUser(fk_user);
    }

    public stage updatestage(stage stage) {
        return stageRepo.save(stage);
    }

    public stage findstageById(int id) {
        return stageRepo.findStageById(id);
    }

    public void deletestage(int id) {
        stageRepo.deleteStageById(id);
    }

    public List<stage> findStageByUser(int id)
    {
        return stageRepo.findAll();
    }
}
