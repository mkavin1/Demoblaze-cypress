class homepage{
    visitpage(){
        cy.visit('https://www.demoblaze.com/')
    }
    signinpage(){
        cy.get('#signin2').click()
        cy.wait(25000)
    }
    loginpagevisit(){
        cy.get('#login2').click()
        cy.wait(2000)
    }
    selectphone(){
        cy.get('.list-group').first().contains('Phones').click()
    }
    checkselectedphone(){
            let phonename = ['Samsung galaxy s6','Nokia lumia 1520','Nexus 6','Samsung galaxy s7']
            cy.get('.hrefch').then(($els) => {
                    let found = false;
                   for (let i = 0; i < $els.length; i++) {
                     const productTitle = $els[i].innerText.trim();
                     if (phonename.includes(productTitle)) {
                     found = true;
                     break; // exit loop once found
                       }
                    }

 
             expect(found).to.be.true;
    })
}




        selectlaptop(){
        cy.get('.list-group').first().contains('Laptops').click()

    }
    checkalllaptopproducts(){
            let phonename = ['Sony vaio i5','Sony vaio i7','MacBook air','MacBook pro']
    cy.get('.hrefch').then(($els) => {
     let found = false;
     for (let i = 0; i < $els.length; i++) {
    const productTitle = $els[i].innerText.trim();

    if (phonename.includes(productTitle)) {
      found = true;
      break; // exit loop once found
    }
  }

  expect(found).to.be.true;
    })
    

    }




    selectmonitor(){
         cy.get('.list-group').first().contains('Monitors').click()
         cy.wait(2500)

    }
    checkallmonitorproducts(){
        let phonename = ['Apple monitor 24']
    
    cy.get('.hrefch').then(($els) => {
  let found = false;
 
  for (let i = 0; i < $els.length; i++) {
    const productTitle = $els[i].innerText.trim();

    if (phonename.includes(productTitle)) {
      found = true;
      break; // exit loop once found
    }
  }


  expect(found).to.be.true;
    })

    }
    aboutuspage(){
      cy.get('.nav-link').eq(2).click()
    }
    checkaboutuspage(){
      cy.get('.vjs-modal-dialog-content').first().should('contain.text','The media could not be loaded, either because the server or network failed or because the format is not supported.')
    }
    selectlogout(){
      cy.get('#logout2').click()
    }
    firstandsecondproductprice(){
      cy.get('.card-block').find('h5').first().then((x)=>{// get the first product price
      var ans = x.text()
      var num1 = ans.slice(1)
      cy.log(num1)

      cy.get('.card-block').find('h5').eq(1).then((x)=>{//get the second product price
         var newans = x.text()
         var num2 = newans.slice(1)
         cy.log(num2)
         cy.log(Number(num2)+Number(num1))

    })
  })
  }
    selectfirstproduct(){
             cy.get('.hrefch').eq(1).click()
    }
    selectsecondproduct(){
      cy.get('.btn.btn-success.btn-lg').click()
      cy.wait(2000)

      cy.get('.nav-item.active').click()
      cy.get('.list-group').first().contains('Phones').click()
      cy.wait(2000)


      
      cy.get('.btn.btn-success.btn-lg').click()
      cy.wait(2000)
    }
}

export default homepage;