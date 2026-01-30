describe("Registration Form Automation", () => {

  beforeEach(() => {
    // Launch the application before each test
    cy.visit("http://localhost:5173");

    // Print Page URL and Title
    cy.url().then(url => {
      cy.log("Page URL: " + url);
    });

    cy.title().then(title => {
      cy.log("Page Title: " + title);
    });
  });

  /* ================================
     Automation Flow A – Negative Scenario
     ================================ */
  it("Negative Scenario - Missing Last Name", () => {

    cy.get('input[name="fname"]').type("Pavan");
    // Last Name intentionally skipped
    cy.get('input[name="email"]').type("pavan@test.com");
    cy.get('input[name="phone"]').type("9876543210");

    cy.get('input[type="radio"][value="Male"]').check();

    cy.get('select[name="country"]').select("India");
    cy.get('select[name="state"]').select("Telangana");
    cy.get('select[name="city"]').select("Hyderabad");

    cy.get('input[name="password"]').type("Test@123");
    cy.get('input[name="confirmPassword"]').type("Test@123");

    cy.get('input[name="terms"]').check();

    cy.contains("Register").click();

    // Validate error message
    cy.contains("Please fix the errors").should("be.visible");

    // Capture screenshot
    cy.screenshot("error-state");
  });

  /* ================================
     Automation Flow B – Positive Scenario
     ================================ */
  it("Positive Scenario - Successful Registration", () => {

    cy.get('input[name="fname"]').type("Pavan");
    cy.get('input[name="lname"]').type("Sai");
    cy.get('input[name="email"]').type("pavansai@test.com");
    cy.get('input[name="phone"]').type("9876543210");
    cy.get('input[name="age"]').type("22");

    cy.get('input[type="radio"][value="Male"]').check();

    cy.get('select[name="country"]').select("India");
    cy.get('select[name="state"]').select("Telangana");
    cy.get('select[name="city"]').select("Hyderabad");

    cy.get('input[name="password"]').type("Test@123");
    cy.get('input[name="confirmPassword"]').type("Test@123");

    cy.get('input[name="terms"]').check();

    cy.contains("Register").click();

    // Validate success message
    cy.contains("Registration Successful").should("be.visible");

    // Validate form reset
    cy.get('input[name="fname"]').should("have.value", "");

    // Capture screenshot
    cy.screenshot("success-state");
  });

  /* ================================
     Automation Flow C – Form Logic Validation
     ================================ */
  it("Form Logic Validation", () => {

    // Country → State dropdown update
    cy.get('select[name="country"]').select("India");
    cy.get('select[name="state"]').should("contain", "Telangana");

    // State → City dropdown update
    cy.get('select[name="state"]').select("Telangana");
    cy.get('select[name="city"]').should("contain", "Hyderabad");

    // Password strength validation
    cy.get('input[name="password"]').type("abc");
    cy.contains("Weak").should("be.visible");

    // Wrong confirm password
    cy.get('input[name="password"]').clear().type("Test@123");
    cy.get('input[name="confirmPassword"]').type("Wrong@123");

    // Submit button should remain disabled
    cy.contains("Register").should("be.disabled");
  });

});
