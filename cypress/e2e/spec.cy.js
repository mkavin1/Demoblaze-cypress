import homepage from "../support/POM/homepage.js"
import signinpage from "../support/POM/signinpage.js";
import loginpage  from "../support/POM/loginpage.js";
import productpage from  "../support/POM/productpage.js";
import cartpage from "../support/POM/cartpage.js"
let Homepage = new homepage();
let Signinpage = new signinpage();
let Loginpage = new loginpage();
let Productpage = new productpage()
let Cartpage = new cartpage()
describe('TESTCASES', () => {
  it('TC_01', () => {
    Homepage.visitpage()
    Homepage.signinpage()
    Signinpage.username()
    Signinpage.password()
    Signinpage.submit()
    
 })

  it('TC_02',()=>{
    Homepage.visitpage()
    Homepage.signinpage()
    Signinpage.password()
    Signinpage.submit()
    Signinpage.assertcheck()
  })



    it('TC_03',()=>{
    Homepage.visitpage()
    Homepage.signinpage()
    Signinpage.username()
    Signinpage.submit()
    Signinpage.assertcheck()

    })




   it('TC_04',()=>{
    Homepage.visitpage()
    Homepage.loginpagevisit()
    Loginpage.loginusername()
    Loginpage.loginpassword()
    Loginpage.submit()
    Loginpage.loginalert()

    
    
})


   it('TC_05',()=>{
    Homepage.visitpage()
    Homepage.loginpagevisit()
    Loginpage.loginvalidname()
    Loginpage.loginvalidpass()
    Loginpage.submit()

    
})



    it('TC_06',()=>{
    Homepage.visitpage()
    Homepage.loginpagevisit()
    Loginpage.loginvalidname()
    Loginpage.loginvalidpass()
    Loginpage.submit()
    Homepage.selectphone()
    Homepage.checkselectedphone()

    })




    it('TC_07',()=>{
    Homepage.visitpage()
    Homepage.loginpagevisit()
    Loginpage.loginvalidname()
    Loginpage.loginvalidpass()
    Loginpage.submit()
    Homepage.selectlaptop()
    Homepage.checkalllaptopproducts()
    })




    it('TC_08',()=>{
    Homepage.visitpage()
    Homepage.loginpagevisit()
    Loginpage.loginvalidname()
    Loginpage.loginvalidpass()
    Loginpage.submit()
    Homepage.selectmonitor()
    Homepage.checkallmonitorproducts()
   
    
    })



    it('TC_09',()=>{
    Homepage.visitpage()
    Homepage.loginpagevisit()
    Loginpage.loginvalidname()
    Loginpage.loginvalidpass()
    Loginpage.submit()
    Homepage.selectmonitor()
    Productpage.selectedproduct()


   
    })  



    it('TC_10',()=>{
    Homepage.visitpage()
    Homepage.loginpagevisit()
    Loginpage.loginvalidname()
    Loginpage.loginvalidpass()
    Loginpage.submit()
    Homepage.selectphone()
    Productpage.addtocartphone()
    Cartpage.visitcart()
    Cartpage.checkaddedtocart()
    
    })
  
    

   





   it('TC_11',()=>{
    Homepage.visitpage()
    Homepage.loginpagevisit()
    Loginpage.loginvalidname()
    Loginpage.loginvalidpass()
    Loginpage.submit()
    Homepage.selectphone()
    Productpage.addtocartphone()
    Cartpage.visitcart()
    Cartpage.deletecart()
    Cartpage.checkdeletedcart()

    

    })
  
    

   



   it('TC_12',()=>{
    Homepage.visitpage()
    Homepage.loginpagevisit()
    Loginpage.loginvalidname()
    Loginpage.loginvalidpass()
    Loginpage.submit()
    Homepage.aboutuspage()
    Homepage.checkaboutuspage()
   })



   it('TC_13',()=>{
    Homepage.visitpage()
    Homepage.loginpagevisit()
    Loginpage.loginvalidname()
    Loginpage.loginvalidpass()
    Loginpage.submit()
    Homepage.selectphone()
    Productpage.addtocartphone()
    Cartpage.visitcart()
    Cartpage.placeorder()
    Cartpage.pname()
    Cartpage.pcountry()
    Cartpage.pcity()
    Cartpage.pcard()
    Cartpage.pmonth()
    Cartpage.pyear()
    Cartpage.selectpurchase()
    Cartpage.checkpurchaseresult()

})
            
              


    it.skip('TC_14',()=>{  // for this need to delete all the product in the cart
     Homepage.visitpage()
    Homepage.loginpagevisit()
    Loginpage.loginvalidname()
    Loginpage.loginvalidpass()
    Loginpage.submit()
    Homepage.selectphone()
    Homepage.firstandsecondproductprice()
    Homepage.selectfirstproduct()
    Homepage.selectsecondproduct()
    Cartpage.visitcart()
    Cartpage.checkproductcalculation()
      


})


          

         

    it('TC_15',()=>{
    Homepage.visitpage()
    Homepage.loginpagevisit()
    Loginpage.loginvalidname()
    Loginpage.loginvalidpass()
    Loginpage.submit()
    Homepage.selectlogout()
    })
  
})














//below is whole code without pom

//   it('TC_02',()=>{
//     cy.visit('https://www.demoblaze.com/')
//     cy.get('#signin2').click()
//     cy.get('#sign-password').type('123')
//     cy.get('.btn.btn-primary').eq(1).click()
//     cy.on('window:alert', (alertText) => {
//    expect(alertText).to.equal('Please fill out Username and Password.');
//                 });

//    })

//     it('TC_03',()=>{
//     cy.visit('https://www.demoblaze.com/')
//     cy.get('#signin2').click()
//     cy.wait(25000)
//     cy.get('#sign-username').type('Ne')
//     cy.get('.btn.btn-primary').eq(1).click()
//     cy.on('window:alert', (alertText) => {
//        expect(alertText).to.equal('Please fill out Username and Password.');
//             });

//    })




//    it('TC_04',()=>{
//     cy.visit('https://www.demoblaze.com/')
//     cy.get('#login2').click()
//     cy.wait(2000)
//     cy.get('#loginusername').type('12345mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmpp')
//     cy.get('#loginpassword').type('123')
//     cy.get('.btn.btn-primary').last().click()
//     cy.wait(4000)
//     cy.on('window:alert', (alertText) => {
//        expect(alertText).to.equal('User does not exist.');
//             });

  

//    })
//    it('TC_05',()=>{
//     cy.visit('https://www.demoblaze.com/')
//     cy.get('#login2').click()
//     cy.wait(2000)
//     cy.get('#loginusername').type('12345pp')
//     cy.get('#loginpassword').type('123')
//     cy.get('.btn.btn-primary').last().click()
  

//    })
//     it('TC_06',()=>{
//     cy.visit('https://www.demoblaze.com/')
//     cy.get('#login2').click()
//     cy.wait(2000)
//     cy.get('#loginusername').type('12345pp')
//     cy.get('#loginpassword').type('123')
//     cy.get('.btn.btn-primary').last().click()
//     cy.get('.list-group').first().contains('Phones').click()
//     let phonename = ['Samsung galaxy s6','Nokia lumia 1520','Nexus 6','Samsung galaxy s7']
    
//     cy.get('.hrefch').then(($els) => {
//   let found = false;

//   // Loop through DOM elements
//   for (let i = 0; i < $els.length; i++) {
//     const productTitle = $els[i].innerText.trim();

//     if (phonename.includes(productTitle)) {
//       found = true;
//       break; // exit loop once found
//     }
//   }

//   // Assert at least one match
//   expect(found).to.be.true;
//     })
//     })




//     it('TC_07',()=>{
//     cy.visit('https://www.demoblaze.com/')
//     cy.get('#login2').click()
//     cy.wait(2000)
//     cy.get('#loginusername').type('12345pp')
//     cy.get('#loginpassword').type('123')
//     cy.get('.btn.btn-primary').last().click()
//     cy.get('.list-group').first().contains('Laptops').click()
//     let phonename = ['Sony vaio i5','Sony vaio i7','MacBook air','MacBook pro']
    
//     cy.get('.hrefch').then(($els) => {
//   let found = false;

//   // Loop through DOM elements
//   for (let i = 0; i < $els.length; i++) {
//     const productTitle = $els[i].innerText.trim();

//     if (phonename.includes(productTitle)) {
//       found = true;
//       break; // exit loop once found
//     }
//   }

//   // Assert at least one match
//   expect(found).to.be.true;
//     })
//     })



//     it('TC_08',()=>{
//       cy.visit('https://www.demoblaze.com/')
//     cy.get('#login2').click()
//     cy.wait(2000)
//     cy.get('#loginusername').type('12345pp')
//     cy.get('#loginpassword').type('123')
//     cy.get('.btn.btn-primary').last().click()
//     cy.get('.list-group').first().contains('Monitors').click()
//     let phonename = ['Apple monitor 24']
    
//     cy.get('.hrefch').then(($els) => {
//   let found = false;
 
//   for (let i = 0; i < $els.length; i++) {
//     const productTitle = $els[i].innerText.trim();

//     if (phonename.includes(productTitle)) {
//       found = true;
//       break; // exit loop once found
//     }
//   }

//   // Assert at least one match
//   expect(found).to.be.true;
//     })
//     })



//     it('TC_09',()=>{
//     cy.visit('https://www.demoblaze.com/')
//     cy.get('#login2').click()
//     cy.wait(2000)
//     cy.get('#loginusername').type('12345pp')
//     cy.get('#loginpassword').type('123')
//     cy.get('.btn.btn-primary').last().click()
//     cy.get('.list-group').first().contains('Monitors').click()
//     var firstproductname
//     cy.get('.hrefch').first().then((x)=>{
//       firstproductname = x.text()
//       cy.log(firstproductname)
//     })
//     cy.get('.hrefch').first().click()
//     cy.get('.name').last().then(x=>{
//          cy.log(x.text())
//          let ans = x.text()
//          expect(ans).to.equal(firstproductname)
//     })
//     })  



//     it('TC_10',()=>{
//     cy.visit('https://www.demoblaze.com/')
//     cy.get('#login2').click()
//     cy.wait(2000)
//     cy.get('#loginusername').type('12345pp')
//     cy.get('#loginpassword').type('123')
//     cy.get('.btn.btn-primary').last().click()
//     cy.get('.list-group').first().contains('Phones').click()
   
//     cy.get('.hrefch').first().then((x)=>{
//          var  phone = x.text()

//          cy.get('.hrefch').first().click()
//     cy.get('.btn.btn-success.btn-lg').click()
//     cy.on('window:alert', (alertText) => {
//        expect(alertText).to.equal('Product added.');
//                });
//     cy.get('#cartur').click()
//     cy.get('.success').first().should('contain.text', phone);
//     })
  
    

//    })





//    it('TC_11',()=>{
//     cy.visit('https://www.demoblaze.com/')
//     cy.get('#login2').click()
//     cy.wait(2000)
//     cy.get('#loginusername').type('12345pp')
//     cy.get('#loginpassword').type('123')
//     cy.get('.btn.btn-primary').last().click()
//     cy.get('.list-group').first().contains('Phones').click()
   
//     cy.get('.hrefch').first().then((x)=>{
//          var  phone = x.text()

//          cy.get('.hrefch').first().click()
//     cy.get('.btn.btn-success.btn-lg').click()
//     cy.on('window:alert', (alertText) => {
//        expect(alertText).to.equal('Product added.');
//                });
//     cy.get('#cartur').click()
//     cy.get('.success').first().contains('Delete').click()
//     cy.wait(2000)
//     cy.get('.success').should('not.exist');

//     })
  
    

//    })



//    it('TC_12',()=>{
//     cy.visit('https://www.demoblaze.com/')
//     cy.get('#login2').click()
//     cy.wait(2000)
//     cy.get('#loginusername').type('12345pp')
//     cy.get('#loginpassword').type('123')
//     cy.get('.btn.btn-primary').last().click()
//     cy.wait(1000)
//     cy.get('.nav-link').eq(2).click()
//     cy.get('.vjs-modal-dialog-content').first().should('contain.text','The media could not be loaded, either because the server or network failed or because the format is not supported.')
//    })



//    it('TC_13',()=>{
//     cy.visit('https://www.demoblaze.com/')
//     cy.get('#login2').click()
//     cy.wait(2000)
//     cy.get('#loginusername').type('12345pp')
//     cy.get('#loginpassword').type('123')
//     cy.get('.btn.btn-primary').last().click()
//     cy.get('.list-group').first().contains('Phones').click()
   
//     cy.get('.hrefch').first().then((x)=>{
//          var  phone = x.text()
//          cy.get('.hrefch').first().click()
//          cy.get('.btn.btn-success.btn-lg').click()
//          cy.on('window:alert', (alertText) => {
//                      expect(alertText).to.equal('Product added.');
//                  });
//          cy.get('#cartur').click()
//          cy.get('.btn.btn-success').click()
//          cy.wait(2000)
//          cy.get('#name').type('KAVIN')
//          cy.get('#country').type('Ind')
//          cy.get('#city').type('kovai')
//          cy.get('#card').type('123')
//          cy.get('#month').type('June')
//          cy.get('#year').type('2025')
//          cy.get('.modal-footer').contains('Purchase').click()
//          cy.wait(5000)
//          cy.get('h2').should('contain.text','Thank you for your purchase!')
//               })
//             })
              


//     it('TC_14',()=>{  // for this need to delete all the product in the cart
//     cy.visit('https://www.demoblaze.com/')
//     cy.get('#login2').click()
//     cy.wait(2000)
//     cy.get('#loginusername').type('12345pp')
//     cy.get('#loginpassword').type('123')
//     cy.get('.btn.btn-primary').last().click()
//     cy.get('.list-group').first().contains('Phones').click()
//     cy.get('.card-block').find('h5').first().then((x)=>{// get the first product price
//       var ans = x.text()
//       var num1 = ans.slice(1)
//       cy.log(num1)

//       cy.get('.card-block').find('h5').eq(1).then((x)=>{//get the second product price
//          var newans = x.text()
//          var num2 = newans.slice(1)
//          cy.log(num2)
//          cy.log(Number(num2)+Number(num1))

      
//       cy.get('.hrefch').first().click()
//       cy.get('.btn.btn-success.btn-lg').click()
//       cy.wait(2000)

//       cy.get('.nav-item.active').click()
//       cy.get('.list-group').first().contains('Phones').click()
//       cy.wait(2000)


//       cy.get('.hrefch').eq(1).click()
//       cy.get('.btn.btn-success.btn-lg').click()
//       cy.wait(2000)

//       cy.get('#cartur').click()
//       cy.wait(2000)
//       cy.get('#totalp').then((x)=>{
//             expect(parseInt(x.text())).to.equal((Number(num1)+Number(num2)))
//          })


//          })


//           })

//          })

//     it('TC_15',()=>{
//     cy.visit('https://www.demoblaze.com/')
//     cy.get('#login2').click()
//     cy.wait(2000)
//     cy.get('#loginusername').type('12345pp')
//     cy.get('#loginpassword').type('123')
//     cy.get('.btn.btn-primary').last().click()
//     cy.get('#logout2').click()
//     })
  
// // })