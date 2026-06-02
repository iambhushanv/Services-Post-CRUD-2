import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Ipost } from '../../models/post';
import { PostService } from '../../services/post.service';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {
isInEditMode : boolean = false
editObj !: Ipost
@ViewChild('postForm') postForm !: NgForm
  constructor(
    private _postService : PostService,
    private _snackBar : SnackBarService
  ) { }

  ngOnInit(): void {
    this.patchForm()
  }

  onAdd(){
    if(this.postForm.valid){
      let newPost : Ipost = {...this.postForm.value, id : Date.now().toString()}
      this._postService.onAdd(newPost)
      .subscribe({
        next : res => {
          this._snackBar.opensnackBar(res.msg)
          this.postForm.reset()
        },
        error : err => {
          this._snackBar.opensnackBar(err.msg)

        }
      })
    }
  }

  patchForm(){
    this._postService.getEdit$
    .subscribe(data => {
      this.editObj = data
      this.postForm.form.patchValue(this.editObj)
      this.isInEditMode = true
    })
  }

  onUpdate(){
    if(this.postForm.valid){
      let updatedPost : Ipost = {...this.postForm.value, id : this.editObj.id}

      this._postService.onUpdate(updatedPost)
      .subscribe({
        next : res => {
          this._snackBar.opensnackBar(res.msg)
          this.postForm.reset()
          this.isInEditMode = false
        },
        error : err => {
          this._snackBar.opensnackBar(err.msg)

        }
      })
    }
  }

}
