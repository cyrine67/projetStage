package Poste.Poste_formation;

import Poste.Poste_formation.model.demande;
import Poste.Poste_formation.service.demandeService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/demande")
public class demandeResource {

    private final demandeService demandeService;

    public demandeResource(demandeService demandeService)
    {
        this.demandeService = demandeService;
    }

    @GetMapping("/all")
    public ResponseEntity<List<demande>> getAlldemandes()
    {
        List<demande> demandes = demandeService.findAlldemande();
        return new ResponseEntity<>(demandes, HttpStatus.OK);
    }

    @GetMapping("/find/{id}")
    public ResponseEntity<demande> getdemandeById(@PathVariable("id")int id)
    {
        demande demande = demandeService.finddemandeById(id);
        return new ResponseEntity<>(demande, HttpStatus.OK);
    }



    @PostMapping("/add")
    public ResponseEntity<demande> adddemande(@RequestBody demande demande)
    {
        demande new_demande = demandeService.adddemande(demande);
        return new ResponseEntity<>(new_demande, HttpStatus.CREATED);
    }

    @PostMapping("/update")
    public ResponseEntity<demande> updatedemande(@RequestBody demande demande)
    {
        demande new_demande = demandeService.updatedemande(demande);
        return new ResponseEntity<>(new_demande, HttpStatus.OK);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deletedemande(@PathVariable("id")int id)
    {
        demandeService.deletedemande(id);
        return new ResponseEntity<>(HttpStatus.OK);
    }

    @GetMapping("/all/user/{FkUser}")
    public ResponseEntity<List<demande>> getAllByFkUser(@PathVariable("FkUser") int FkUser) {
        List<demande> demandes = demandeService.findAllByFkUser(FkUser);
        return new ResponseEntity<>(demandes, HttpStatus.OK);
    }

    @GetMapping("/all/stage/{FkStage}")
    public ResponseEntity<List<demande>> getAllByFkStage(@PathVariable("FkStage") int FkStage) {
        List<demande> demandes = demandeService.findAllByFkStage(FkStage);
        return new ResponseEntity<>(demandes, HttpStatus.OK);
    }

}
