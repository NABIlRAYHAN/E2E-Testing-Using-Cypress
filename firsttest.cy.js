// cypress/e2e/event.cy.js

describe("Event Page - Explore, Sort & Date Filter", () => {
  beforeEach(() => {
    cy.visit("https://www.theattention.network/event", {
      failOnStatusCode: false,
    });

    // Ignore React errors
    Cypress.on("uncaught:exception", () => false);
  });

  it("should explore events and see list", () => {
    cy.contains("Explore").click();
    cy.get("#event-cards", { timeout: 10000 }).should("exist");
  });

  it("should sort events by Price: High to Low", () => {
    cy.contains("Explore").click();
    cy.contains("Earliest Events").click();
    cy.contains(/High to Low/i).click();
    cy.get("#event-cards", { timeout: 10000 }).should("exist");
  });

  it("should sort events by Price: Low to High", () => {
    cy.contains("Explore").click();
    cy.contains("Earliest Events").click();
    cy.contains(/Low to High/i).click();
    cy.get("#event-cards", { timeout: 10000 }).should("exist");
  });

  it("should sort events by Earliest Event", () => {
    cy.contains("Explore").click();
    cy.contains("Earliest Events").click();
    cy.contains(/Earliest/i).click();
    cy.get("#event-cards", { timeout: 10000 }).should("exist");
  });

  it("should sort events by Name A to Z", () => {
    cy.contains("Explore").click();
    cy.contains("Earliest Events").click();
    cy.contains(/A to Z/i).click();
    cy.get("#event-cards", { timeout: 10000 }).should("exist");
  });

  it("should sort events by Name Z to A", () => {
    cy.contains("Explore").click();
    cy.contains("Earliest Events").click();
    cy.contains(/Z to A/i).click();
    cy.get("#event-cards", { timeout: 10000 }).should("exist");
  });

  it("should filter events by a specific date", () => {
    cy.contains("Explore").click();

    cy.get("#event-cards", { timeout: 10000 }).should("exist");

    cy.contains(/Date\s*:\s*All Time/i, { timeout: 10000 }).click();

    // Select August 23, 2025
    cy.contains("August 2025").should("be.visible");
    cy.contains(/^23$/).click();
    cy.contains("Apply").click();

    cy.get("#event-cards", { timeout: 10000 }).should("exist");
    cy.get("#event-cards").children().should("have.length.greaterThan", 0);

    cy.get("#event-cards")
      .invoke("text")
      .then((allText) => {
        cy.log("Event texts found: " + allText);
        expect(allText).to.match(/\b23\b.*2025/);
      });
  });

  it("should filter events by Today, This Week, and This Month", () => {
    cy.contains("Explore").click();
    cy.get("#event-cards", { timeout: 10000 }).as("initialCount");

    cy.contains(/Date\s*:\s*All Time/i).click();

    cy.contains("Today").click();
    cy.contains("Apply").click();
    cy.get("#event-cards").children().should("have.length.greaterThan", 0);

    cy.contains(/Date\s*:/i).click();
    cy.contains("This Week").click();
    cy.contains("Apply").click();
    cy.get("#event-cards").children().should("have.length.greaterThan", 0);

    cy.contains(/Date\s*:/i).click();
    cy.contains("This Month").click();
    cy.contains("Apply").click();
    cy.get("#event-cards").children().should("have.length.greaterThan", 0);
  });

  it("should filter events by custom date range", () => {
    cy.contains("Explore").click();
    cy.get("#event-cards", { timeout: 10000 }).should("exist");

    cy.contains(/Date\s*:\s*All Time/i).click();

    // Choose "from" date
    cy.contains("August 2025").should("be.visible");
    cy.contains(/^20$/).click();

    // Choose "to" date
    cy.contains(/^25$/).click();

    cy.contains("Apply").click();

    cy.get("#event-cards").children().should("have.length.greaterThan", 0);
  });

  
});