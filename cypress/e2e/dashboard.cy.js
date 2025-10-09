describe("Dashboard Page Test Cases", () => {
    beforeEach(() => {
        cy.visit("http://localhost:3000");
    });
    it("Do Login With Correct Values", () => {
        const email = cy.get("input[name='email']");
        email.type("user@react.test");

        const password = cy.get("input[name='password']");
        password.type("password");

        const button = cy.get("button");
        button.click();

        cy.on("window:alert", (text) => {
            expect(text).to.contains("welcome");
        });

        cy.url().should("eq", "http://localhost:3000/dashboard");
    });

    it("Found No Post for the First Time", () => {
        cy.get("input[name='email']").type("user@react.test");
        cy.get("input[name='password']").type("password");
        cy.get("button").click();

        cy.on("window:alert", (text) => {
            expect(text).to.contains("welcome");
        });

        cy.url().should("eq", "http://localhost:3000/dashboard");

        cy.contains("Found 0 photos");
    });

    it('Contains Image url and description input, and publish button', () => {
        //check image
        const image = cy.get("name(name='image)");
        image.should('visible');
        image.should('have.attr', 'type', 'url');
        image.should('have.attr', 'required', 'required');
        image.should('have.attr', 'placeholder', 'image URL');

        //check description
        const description = cy.get("name(name='desc)");
        description.should("visible");
        description.should("have.attr", "type", "text");
        description.should("have.attr", "required", "required");
        description.should("have.attr", "placeholder", "What's on your mind?");

        //check publish button
        const button = cy.get("button");
        button.should('visible');
        button.contains('Publis!')
        button.should('have.css', 'background-color', 'rgb(79, 70, 229)');
        button.should('have.css', 'color', 'rgb(255, 255, 255)');
    });
});