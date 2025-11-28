from django.core.management.base import BaseCommand
from products.models import Product

class Command(BaseCommand):
    help = 'Seeds the database with sample products'

    def handle(self, *args, **kwargs):
        products = [
            {
                'name': 'Crema Hidratante Facial',
                'description': 'Crema hidratante profunda para todo tipo de piel. Contiene ácido hialurónico y vitamina E.',
                'price': 25.99,
                'stock': 50
            },
            {
                'name': 'Serum Vitamina C',
                'description': 'Serum antioxidante que ilumina y unifica el tono de la piel. Ideal para uso diario.',
                'price': 35.50,
                'stock': 30
            },
            {
                'name': 'Protector Solar SPF 50',
                'description': 'Protección alta contra rayos UVA/UVB. Textura ligera y no grasa.',
                'price': 18.00,
                'stock': 100
            },
            {
                'name': 'Limpiador Facial Suave',
                'description': 'Elimina impurezas sin resecar la piel. Con extractos naturales de manzanilla.',
                'price': 15.00,
                'stock': 45
            },
            {
                'name': 'Tónico Revitalizante',
                'description': 'Equilibra el pH de la piel y prepara el rostro para la hidratación.',
                'price': 12.50,
                'stock': 60
            }
        ]

        for p_data in products:
            Product.objects.get_or_create(name=p_data['name'], defaults=p_data)
            self.stdout.write(self.style.SUCCESS(f'Successfully created product "{p_data["name"]}"'))
