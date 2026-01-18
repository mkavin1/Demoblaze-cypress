class cartpage{
    visitcart(){
       cy.get('#cartur').click()
    }
    checkaddedtocart(){
    // cy.get('.success').first().should('contain.text', phone);
    cy.get('@phoneName').then((phoneName) => {
    cy.get('.success').first().should('contain.text', phoneName);
    });
  
    

    }
    deletecart(){
         cy.get('.success').first().contains('Delete').click()
         cy.wait(2000)
    }
    checkdeletedcart(){
        cy.get('.success').should('not.exist');
    }
    placeorder(){
         cy.get('.btn.btn-success').click()
         cy.wait(2000)

    }
    pname(){
          cy.get('#name').type('KAVIN')

    }
    pcountry(){
           cy.get('#country').type('Ind')
    }
    pcity(){
          cy.get('#city').type('kovai')
    }
    pcard(){
         cy.get('#card').type('123')
    }
    pmonth(){
              cy.get('#month').type('June')
    }
    pyear(){
           cy.get('#year').type('2025')
    }
    selectpurchase(){
         cy.get('.modal-footer').contains('Purchase').click()
         cy.wait(5000)
    }
    checkpurchaseresult(){
        cy.get('h2').should('contain.text','Thank you for your purchase!')
    }
}

        
export default cartpage