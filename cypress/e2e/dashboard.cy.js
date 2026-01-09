describe("Dashboard Page Test Cases", () => {
    beforeEach(() => {
        cy.visit("http://localhost:3000");
    });

    it("Do Login With Correct Values", () => {
        cy.login();
    });

    it("Found No Post for the First Time", () => {
        cy.login();
        cy.contains("Found 0 photos");
    });

    it("Contains Image url and description input, and publish button", () => {
        cy.login();

        //check images
        cy.get("input[name='image']")
            .should('be.visible')
            .and('have.attr', 'type', 'url')
            .and('have.attr', 'required', 'required')
            .and('have.attr', 'placeholder', 'Image URL');

        //check description
        cy.get("input[name='desc']")
            .should("be.visible")
            .and("have.attr", "type", "text")
            .and("have.attr", "required", "required")
            .and("have.attr", "placeholder", "What's on your mind?");

        //check publish button
        cy.get("button")
            .should('be.visible')
            .contains('Publish')  
            .should('have.css', 'background-color', 'rgb(79, 70, 229)')
            .and('have.css', 'color', 'rgb(255, 255, 255)');
    });

    it("Upload Some Photos", () => {
        cy.login();
        
        // Setup alert stub once before the loop
        cy.window().then((win) => {
            cy.stub(win, 'alert').as('alertStub');
        });
        
        const photos = [
            {
                imageValue:
                "https://images.unsplash.com/photo-1657030391597-a02cad4ec92c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxlZGl0b3JpYWwtZmVlZHw0fHx8ZW58MHx8fHw%3D&auto=format&fit=crop&w=500&q=60",
                descriptionValue: "Image 1: Lorem Ipsum",
            },
            {
                imageValue:
                "https://images.unsplash.com/photo-1657028310103-f53dd49a856a?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxlZGl0b3JpYWwtZmVlZHw5fHx8ZW58MHx8fHw%3D&auto=format&fit=crop&w=500&q=60",
                descriptionValue: "Image 2: Lorem Ipsum",
            },
        ];

        photos.forEach(({ imageValue, descriptionValue }) => {
            cy.get("input[name='image']")
                .should('be.visible')
                .clear()
                .type(imageValue);

            cy.get("input[name='desc']")
                .should('be.visible')
                .clear()
                .type(descriptionValue);

            cy.get("button")
                .should('be.visible')
                .click();

            // Verify alert for each publis
            cy.get('@alertStub').should('have.been.calledWith', 'published!');

            // Wait for upload to complete
            cy.wait(500);

            //check uploaded image is exist
            cy.get("img").should("have.attr", "src", imageValue);
            cy.contains(descriptionValue);
        });

        cy.contains(`Found ${photos.length} photos`);
    });
});
