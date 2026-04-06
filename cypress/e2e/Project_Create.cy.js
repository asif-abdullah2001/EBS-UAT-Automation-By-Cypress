import loginPage from '../page-objects/LoginPage';
import projectPage from '../page-objects/ProjectPage';

describe('Project Creation - Comprehensive Integrated Flow', () => {
    beforeEach(() => {
        loginPage.visit();
    });

    it('Should successfully login and fill all project and work order details', () => {
        // 1-5: Login Phase
        loginPage.clickFirstLogin();
        loginPage.clickSecondLogin();
        loginPage.login(Cypress.env('username'), Cypress.env('password'));

        // Verification after login
        cy.url().should('not.include', 'login');

        // 6-10: Navigation and Add Project
        projectPage.navigateToProjectModule();
        projectPage.clickAddProject();
        cy.url().should('include', '/project/add-new-project');

        // 11-14: Basic Project Data
        projectPage.selectProjectSize('Medium');
        projectPage.selectProjectType('Internal Project');
        projectPage.enterProjectName('EBS');
        projectPage.enterReferenceNumber('10');

        // 18. Work order reference
        projectPage.enterWorkOrderRef('abc');

        // 19. Work order date (Already has ID #work_order_date)
        projectPage.setWorkOrderDate('2026-04-05');

        // 20. Key person name
        projectPage.enterKeyPerson('Tahsina Sabrin');

        // 21-22. Role and Status (first person)
        projectPage.selectResponsibleRole('Support', 0);
        projectPage.selectResponsibleStatus('Active', 0);

        // 23. Project responsible person
        projectPage.enterResponsibleVendor('tahsina sabrin');

        // 24-25. Role and Status (second person if exists)
        projectPage.selectResponsibleRole('Support', 1);
        projectPage.selectResponsibleStatus('Active', 1);

        // 26-27. Dates (format YYYY-MM-DD should work for type="date")
        // If these fail, check if icons actually toggle another hidden field.
        projectPage.setStartDate('2026-04-05');
        projectPage.setEndDate('2026-04-07');
        projectPage.setLiveDate('2026-04-10');

        // 28. Status dropdown
        projectPage.selectStatus('Active');

        // 29-30. Progress and AMC
        projectPage.setProgress(30);
        projectPage.selectAMCStatus('Under AMC');

        // 31. Click Save
        projectPage.clickSave();

        // Final wait/assertion to confirm the request went through
        // cy.contains('success').should('be.visible');
    });
});
