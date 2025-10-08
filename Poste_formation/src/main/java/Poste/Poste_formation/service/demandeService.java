package Poste.Poste_formation.service;

import Poste.Poste_formation.model.demande;
import Poste.Poste_formation.repo.demandeRepo;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class demandeService {
    private final demandeRepo demandeRepo;

    @Autowired
    public demandeService(demandeRepo demandeRepo) {
        this.demandeRepo = demandeRepo;
    }


    public demande adddemande(demande demande) {
        return demandeRepo.save(demande);
    }

    public List<demande> findAlldemande()
    {
        return demandeRepo.findAll();
    }

    public List<demande> findAllByFkUser(int FkUser)
    {
        return demandeRepo.findAllByFkUser(FkUser);
    }

    public List<demande> findAllByFkStage(int FkStage)
    {
        return demandeRepo.findAllByFkStage(FkStage);
    }

    public demande updatedemande(demande demande) {
        return demandeRepo.save(demande);
    }

    public demande finddemandeById(int id) {
        return demandeRepo.findDemandeById(id);
    }

    @Transactional
    public void deletedemande(Integer id) {
        demandeRepo.deleteDemandeById(id);
    }
}
