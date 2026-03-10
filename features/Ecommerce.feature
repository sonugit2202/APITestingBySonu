Feature: Ecommerce Validations

    Scenario: "Validate end to end Placing an order"
        Given login to Ecommerece application with valid "sonuratish22@gmail.com" and "Sonu@2202"
        When Add "zara coat 3" to cart
        Then enter validate details and place the order
    



