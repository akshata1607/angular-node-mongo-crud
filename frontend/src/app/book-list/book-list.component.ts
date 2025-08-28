import { Component, OnInit } from '@angular/core';
import { Book, BookService } from '../book.service';

@Component({
  selector: 'app-book-list',
  templateUrl: './book-list.component.html'
})
export class BookListComponent implements OnInit {
  books: Book[] = [];
  newBook: Book = { title: '', author: '', year: new Date().getFullYear() };

  constructor(private bookService: BookService) { }

  ngOnInit() {
    this.loadBooks();
  }

  loadBooks() {
    this.bookService.getBooks().subscribe(data => this.books = data);
  }

  addBook() {
    this.bookService.addBook(this.newBook).subscribe(() => {
      this.newBook = { title: '', author: '', year: new Date().getFullYear() };
      this.loadBooks();
    });
  }

  updateBook(book: Book) {
    if (book._id) {
      this.bookService.updateBook(book._id, book).subscribe(() => this.loadBooks());
    }
  }

  deleteBook(id: string | undefined) {
    if (id) {
      this.bookService.deleteBook(id).subscribe(() => this.loadBooks());
    }
  }
}
