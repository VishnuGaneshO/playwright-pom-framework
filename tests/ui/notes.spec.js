const { test, expect } = require('@playwright/test');
const { AuthApi } = require('../../api/auth.api');
const { NotesPage } = require('../../pages/notes.page');
const { generateUser } = require('../../utils/dataGenerator');
const { notesData } = require('../../test-data/notes.data');

test.describe('Notes Dashboard', () => {
    let notesPage;

    test.beforeEach(async ({ page, request }) => {
        const authApi = new AuthApi(request);
        const user = generateUser();

        await authApi.register(user.name, user.email, user.password);
        const loginResponse = await authApi.login(user.email, user.password);
        expect(loginResponse.status()).toBe(200);

        const token = (await loginResponse.json()).data.token;

        await page.addInitScript((authToken) => {
            window.localStorage.setItem('token', authToken);
        }, token);

        notesPage = new NotesPage(page);
        await notesPage.goto();
    });

    test('should bypass UI login using API token and open notes dashboard', async () => {
        await expect(notesPage.logoutButton).toBeVisible();
    });

    test('should create a new note and display it on the dashboard', async () => {
        await notesPage.createNote('Work', 'Learn Playwright POM', 'Build a clean automation framework');

        await expect(notesPage.noteTitleCard).toBeVisible();
        await expect(notesPage.noteTitleCard).toContainText('Learn Playwright POM');
    });

    test('should edit an existing note', async () => {
        await notesPage.createNote(notesData.create.category,
            notesData.create.title,
            notesData.create.description);
        await notesPage.editNote(notesData.update.title, notesData.update.description);

        await expect(notesPage.noteTitleCard).toContainText(notesData.update.title);
    });

    test('should delete an existing note', async () => {
        await notesPage.createNote(notesData.delete.category,
            notesData.delete.title,
            notesData.delete.description);
        await notesPage.deleteNote();

        await expect(notesPage.noteTitleCard).not.toBeVisible();
    });
});