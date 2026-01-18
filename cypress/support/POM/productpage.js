class productpage{
    selectedproduct(){
    var firstproductname
    cy.get('.hrefch').first().then((x)=>{
      firstproductname = x.text()
      cy.log(firstproductname)
    })
    cy.get('.hrefch').first().click()
    cy.get('.name').last().then(x=>{
         cy.log(x.text())
         let ans = x.text()
         expect(ans).to.equal(firstproductname)
    })
    }

    addtocartphone(){
          cy.get('.hrefch').first().then((x)=>{
         var  phone = x.text()
         cy.wrap(phone).as('phoneName'); 

         cy.get('.hrefch').first().click()
    cy.get('.btn.btn-success.btn-lg').click()
    cy.on('window:alert', (alertText) => {
       expect(alertText).to.equal('Product added.');
               })
              })
            }
    checkproductcalculation(){
            cy.get('#totalp').then((x)=>{
            expect(parseInt(x.text())).to.equal((Number(num1)+Number(num2)))
         })
    }

    
}

export default productpage;