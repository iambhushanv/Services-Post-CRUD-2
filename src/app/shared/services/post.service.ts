import { Injectable } from '@angular/core';
import { Ipost } from '../models/post';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  postArr: Array<Ipost> = [
    {
      title: 'Angular',
      content: 'Angular is a TypeScript-based framework by Google used to build dynamic single-page web applications with powerful tools and structured architecture.',
      id: 'slkjf'
    },
    {
      title: 'React',
      content: 'React is a JavaScript library by Facebook for building fast user interfaces using reusable components and a virtual DOM rendering approach.',
      id: 'mxqrt'
    },
    {
      title: 'Express.js',
      content: 'Express.js is a minimal and flexible Node.js web framework that provides robust features for building fast and scalable backend web applications.',
      id: 'pqlmn'
    }
  ]
  constructor() { }

  editSubject$ : Subject<Ipost> = new Subject<Ipost>()

  emitedit(obj:Ipost){
    this.editSubject$.next(obj)
  }

  getEdit$ : Observable<Ipost> = this.editSubject$.asObservable()

  fetchPost(): Observable<Ipost[]>{
    return of(this.postArr)
  }

  onAdd(obj: Ipost){
    this.postArr.unshift(obj)
    return of({
      msg: `The new post with id ${obj.id} is added successfully !!!`,
      data : obj
    })
  }

  onUpdate(obj:Ipost){
    let getIndex = this.postArr.findIndex(p => p.id === obj.id)
    this.postArr[getIndex] = obj
     return of({
      msg: `The post with id ${obj.id} is updated successfully !!!`,
      data : obj
    })
  }

  onRemove(id: string){
    let getIndex = this.postArr.findIndex(p => p.id === id)
    let arr = this.postArr.splice(getIndex, 1)
      return of({
      msg: `The post with id ${id} is removed successfully !!!`,
      data : arr[0]
    })
  }

  }



