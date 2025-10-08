package Poste.Poste_formation.service;
import Poste.Poste_formation.model.formation;
import  Poste.Poste_formation.repo.formationRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class formationService {
    private final formationRepo formationRepo;

    @Autowired
    public formationService(formationRepo formationRepo) {
      this.formationRepo = formationRepo;
    }


    public formation addFormation(formation formation) {
        return formationRepo.save(formation);
    }

    public List<formation> findAllFormation()
    {
        return formationRepo.findAll();
    }

    public formation updateFormation(formation formation) {
        return formationRepo.save(formation);
    }

    public formation findFormationById(int id) {
        return formationRepo.findFormationById(id);
    }

    public void deleteFormation(int id) {
        formationRepo.deleteFormationById(id);
    }


}
