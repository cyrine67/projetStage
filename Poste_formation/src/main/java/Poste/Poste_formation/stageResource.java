package Poste.Poste_formation;

import Poste.Poste_formation.model.demande;
import Poste.Poste_formation.model.stage;
import Poste.Poste_formation.service.stageService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/stage")
public class stageResource {

    private final stageService stageService;

    public stageResource(stageService stageService)
    {
        this.stageService = stageService;
    }

    @GetMapping("/all")
    public ResponseEntity<List<stage>> getAllstages()
    {
        List<stage> stages = stageService.findAllstage();
        return new ResponseEntity<>(stages, HttpStatus.OK);
    }

    @GetMapping("/find/{id}")
    public ResponseEntity<stage> getstageById(@PathVariable("id")int id)
    {
        stage stage = stageService.findstageById(id);
        return new ResponseEntity<>(stage, HttpStatus.OK);
    }



    @PostMapping("/add")
    public ResponseEntity<stage> addstage(@RequestBody stage stage)
    {
        stage new_stage = stageService.addstage(stage);
        return new ResponseEntity<>(new_stage, HttpStatus.CREATED);
    }

    @PostMapping("/update")
    public ResponseEntity<stage> updatestage(@RequestBody stage stage)
    {
        stage new_stage = stageService.updatestage(stage);
        return new ResponseEntity<>(new_stage, HttpStatus.OK);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deletestage(@PathVariable("id")int id)
    {
        stageService.deletestage(id);
        return new ResponseEntity<>(HttpStatus.OK);
    }

    @GetMapping("/all/{fk_user}")
    public ResponseEntity<List<stage>> getAllstagesByFk_user(@PathVariable("fk_user") int fk_user) {
        List<stage> stages = stageService.findByFkUser(fk_user);
        return new ResponseEntity<>(stages, HttpStatus.OK);
    }


    public stageService getstageService() {
        return stageService;
    }
}
