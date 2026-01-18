class signinpage{
    username(){
       cy.get('#sign-username').type('Ne1')
    }
    password(){
       cy.get('#sign-password').type('123')
       
    }
    assertcheck(){
            cy.on('window:alert', (alertText) => {
           expect(alertText).to.equal('Please fill out Username and Password.');
                });

   }
   submit(){
      cy.get('.btn.btn-primary').eq(1).click()
   }
}
    


export default signinpage;