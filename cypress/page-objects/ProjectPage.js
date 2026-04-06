class ProjectPage {
  // Selectors
  elements = {
    projectsMenu: () => cy.contains('span', 'Projects'),
    projectSubMenu: () => cy.get('a[href="https://uat-crm.oss.net.bd/project"]').contains('Project'),
    addProjectBtn: () => cy.contains('button', 'Add Project'),

    projectSizeDropdown: () => cy.get('#size'),
    projectTypeDropdown: () => cy.get('#type'),
    projectNameInput: () => cy.get('#caption'),
    referenceNumberInput: () => cy.get('#ref_no'),

    workOrderRefInput: () => cy.get('#work_order_ref'),
    workOrderDateInput: () => cy.get('#work_order_date'),
    keyPersonInput: () => cy.get('#key_person'),
    responsibleVendorRole: () => cy.get('#responsible_vendor_role'),
    responsibleVendorStatus: () => cy.get('#responsible_vendor_status'),
    responsibleVendorInput: () => cy.get('#responsible_vendor'),
    
    // Dates — label text দিয়ে closest input খোঁজে
    startDateInput: () => cy.contains('Possible Start Date').closest('div, td').find('input').first(),
    endDateInput: () => cy.contains('End Date').closest('div, td').find('input').first(),
    liveDateInput: () => cy.contains('Go Live Date').closest('div, td').find('input').first(),

    statusDropdown: () => cy.get('#status'),
    progressSlider: () => cy.get('#progress'),
    amcStatusDropdown: () => cy.get('#amc_status'),
    saveBtn: () => cy.get('#save_btn')
  };

  navigateToProjectModule() {
    this.elements.projectsMenu().click();
    this.elements.projectSubMenu().click();
  }

  clickAddProject() {
    this.elements.addProjectBtn().click();
  }

  selectProjectSize(size) { this.elements.projectSizeDropdown().select(size); }
  selectProjectType(type) { this.elements.projectTypeDropdown().select(type); }
  enterProjectName(name) { this.elements.projectNameInput().type(name); }
  enterReferenceNumber(refNo) { this.elements.referenceNumberInput().type(refNo); }

  enterWorkOrderRef(ref) { this.elements.workOrderRefInput().type(ref); }
  setWorkOrderDate(date) { this.elements.workOrderDateInput().type(date); }
  enterKeyPerson(name) { this.elements.keyPersonInput().type(name); }
  
  selectResponsibleRole(role, index = 0) { 
    this.elements.responsibleVendorRole().then($els => {
      if ($els.length > index) {
        cy.wrap($els).eq(index).select(role);
      } else {
        cy.wrap($els).first().select(role);
      }
    });
  }

  selectResponsibleStatus(status, index = 0) { 
    this.elements.responsibleVendorStatus().then($els => {
      if ($els.length > index) {
        cy.wrap($els).eq(index).select(status);
      } else {
        cy.wrap($els).first().select(status);
      }
    });
  }

  enterResponsibleVendor(name) { this.elements.responsibleVendorInput().type(name); }

  setStartDate(date) {
    this.elements.startDateInput().first()
      .invoke('val', date)
      .trigger('change', { force: true })
      .trigger('input', { force: true });
  }

  setEndDate(date) {
    this.elements.endDateInput().first()
      .invoke('val', date)
      .trigger('change', { force: true })
      .trigger('input', { force: true });
  }

  setLiveDate(date) {
    this.elements.liveDateInput().first()
      .invoke('val', date)
      .trigger('change', { force: true })
      .trigger('input', { force: true });
  }

  selectStatus(status) { this.elements.statusDropdown().select(status); }
  
  setProgress(value) { 
    this.elements.progressSlider()
      .invoke('val', value)
      .trigger('change')
      .trigger('input'); 
  }
  
  selectAMCStatus(status) { this.elements.amcStatusDropdown().select(status); }
  clickSave() { this.elements.saveBtn().click(); }
}

export default new ProjectPage();
