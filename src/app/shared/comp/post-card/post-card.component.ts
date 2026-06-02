import { Component, OnInit } from '@angular/core';
import { PostService } from '../../services/post.service';
import { SnackBarService } from '../../services/snack-bar.service';
import { Ipost } from '../../models/post';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from './get-confirm/get-confirm.component';
import { config } from 'rxjs';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
  getpostArr !: Array<Ipost>
  constructor(
    private _postService : PostService,
    private _snackBar : SnackBarService,
    private _matDialog : MatDialog
  ) { }

  ngOnInit(): void {
    this.fethPost()
  }

  fethPost(){
    this._postService.fetchPost()
    .subscribe({
      next : res => {
        this.getpostArr = res
      },
      error : err => {
        console.log(err);
        
      }
    })
  }

  trackByFun(index: number, post: Ipost){
    return post.id
  }

  onEdit(obj:Ipost){
    this._postService.emitedit(obj)
  }

  onRemove(id: string){
    let config = new MatDialogConfig()
    config.width = '350px'
    config.disableClose = true
    config.data = `Are you sure, you want to remove the post with id ${id} ?`
    let matR = this._matDialog.open(GetConfirmComponent, config)
    matR.afterClosed().subscribe(confirm => {
      if(confirm){
        this._postService.onRemove(id)
        .subscribe({
           next : res => {
            this._snackBar.opensnackBar(res.msg)
           },
           error : err => {
            this._snackBar.opensnackBar(err.msg)

           }
        })
        
      }
    })
  }



}
