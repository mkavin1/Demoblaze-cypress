class loginpage{
    loginusername(){
        cy.get('#loginusername').type('12345mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmpp')
    }
    loginpassword(){
    cy.get('#loginpassword').type('123')
    }
    submit(){
       cy.get('.btn.btn-primary').last().click()
       cy.wait(4000)
    }
    loginalert(){
      cy.on('window:alert', (alertText) => {
       expect(alertText).to.equal('User does not exist.');
            });
    }
    loginvalidname(){
    cy.get('#loginusername').type('12345pp')
    
    }
    loginvalidpass(){
        cy.get('#loginpassword').type('123')
    }
}

export default loginpage;