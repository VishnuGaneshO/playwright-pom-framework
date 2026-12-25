class NotesPage {

    constructor(page) {
        this.page = page;

        this.addNoteButton = page.getByTestId('add-new-note');
        this.categoryDropdown = page.getByTestId('note-category');
        this.titleInput = page.getByTestId('note-title');
        this.describeTextArea = page.getByTestId('note-description');
        this.createSubmitButton = page.getByTestId('note-submit');
        this.logoutButton = page.getByTestId('logout');
        this.noteTitleCard = page.getByTestId('note-card-title');
        this.editNoteButton = page.getByTestId('note-edit');
        this.deleteNoteButton = page.getByTestId('note-delete');
        this.confirmDeleteButton = page.getByTestId('note-delete-confirm');
    }

    async goto() {
        await this.page.goto('/notes/app');
    }

    async createNote(category, title, description) {

        await this.addNoteButton.click();
        await this.categoryDropdown.selectOption(category);
        await this.titleInput.fill(title);
        await this.describeTextArea.fill(description);
        await this.createSubmitButton.click();

    }

    async editNote(newTitle, newDescription) {

        await this.editNoteButton.click();
        await this.titleInput.fill(newTitle);
        await this.describeTextArea.fill(newDescription);
        await this.createSubmitButton.click();
    }

    async deleteNote() {
        await this.deleteNoteButton.click();
        await this.confirmDeleteButton.click();
    }
}

module.exports = { NotesPage };