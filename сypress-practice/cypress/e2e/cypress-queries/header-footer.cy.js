describe('Qauto: header and footer', () => {
    beforeEach(() => {
        cy.visit('https://qauto.forstudy.space/', {
            auth: {
                username: 'guest',
                password: 'welcome2qauto',
            },
        });
    });

    it('shows Sign In button in header', () => {
    cy.get('header').contains('button', 'Sign In').should('be.visible');
    });

    it('shows logo in header', () => {
    cy.get('header .header_logo').should('be.visible');
});

    it('shows Home link in header', () => {
    cy.get('header').contains('a', 'Home').should('be.visible');
});

    it('shows About button in header', () => {
    cy.get('header').contains('button', 'About').should('be.visible');
});

    it('shows Contacts button in header', () => {
    cy.get('header').contains('button', 'Contacts').should('be.visible');
});

    it('shows Guest log in button in header', () => {
    cy.get('header').contains('button', 'Guest log in').should('be.visible');
});


const socials = [
    { name: 'Facebook', href: 'https://www.facebook.com/Hillel.IT.School' },
    { name: 'Telegram', href: 'https://t.me/ithillel_kyiv' },
    { name: 'YouTube', href: 'https://www.youtube.com/user/HillelITSchool?sub_confirmation=1' },
    { name: 'Instagram', href: 'https://www.instagram.com/hillel_itschool' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/school/ithillel' },
];

socials.forEach((social) => {
    it(`shows ${social.name} link in contacts`, () => {
        cy.get('#contactsSection')
            .find(`a[href*="${social.href}"]`)
            .should('be.visible');
    });
});

it('shows ithillel.ua link in contacts', () => {
    cy.get('#contactsSection').contains('a', 'ithillel.ua').should('be.visible');
});

it('shows support email link in contacts', () => {
    cy.get('#contactsSection').contains('a', 'support@ithillel.ua').should('be.visible');
});

});   

