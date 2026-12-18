const test = require('node:test');
const assert = require('node:assert/strict');
const { Book, EBook } = require('./script');

test('Book stores title and author and returns book information', () => {
    const book = new Book('1984', 'George Orwell');

    assert.equal(book.title, '1984');
    assert.equal(book.author, 'George Orwell');
    assert.equal(book.getInfo(), '1984 by George Orwell');
});

test('Book changes its title', () => {
    const book = new Book('1984', 'George Orwell');

    book.changeTitle('Nineteen Eighty-Four');

    assert.equal(book.title, 'Nineteen Eighty-Four');
    assert.equal(book.getInfo(), 'Nineteen Eighty-Four by George Orwell');
});

test('EBook inherits Book and stores file format', () => {
    const ebook = new EBook('1984', 'George Orwell', 'epub');

    assert.ok(ebook instanceof Book);
    assert.equal(ebook.author, 'George Orwell');
    assert.equal(ebook.format, 'epub');
    assert.equal(ebook.getInfo(), '1984 by George Orwell');
});

test('EBook returns file name and reflects title changes', () => {
    const ebook = new EBook('1984', 'George Orwell', 'epub');

    assert.equal(ebook.getFileName(), '1984.epub');

    ebook.changeTitle('Nineteen Eighty-Four');

    assert.equal(ebook.getFileName(), 'Nineteen Eighty-Four.epub');
});
