import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Tutorial } from '../../models/tutorial.model';
import { TutorialService } from '../../services/tutorial';


@Component({
  selector: 'app-add-tutorial',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-tutorial.html',
  styleUrl: './add-tutorial.css',
})
export class AddTutorial {
  tutorial: Tutorial = {
    title: '',
    description: '',
    published: false

};
  submitted = false;

  constructor(private tutorialService: TutorialService) {}

   saveTutorial(): void {
    const data = {
      title: this.tutorial.title,
      description: this.tutorial.description
    };

    this.tutorialService.create(data)
      .subscribe({
        next: (res) => {
          console.log(res);
          this.submitted = true;
        },
        error: (e) => console.error(e)
      });
  }

  newTutorial(): void {
    this.submitted = false;
    this.tutorial = {
      title: '',
      description: '',
      published: false
    };
  }
}
