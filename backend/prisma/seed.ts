import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.bookingGuest.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.couponUsage.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.tourDate.deleteMany();
  await prisma.tourImage.deleteMany();
  await prisma.review.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.tour.deleteMany();
  await prisma.destination.deleteMany();
  await prisma.city.deleteMany();
  await prisma.category.deleteMany();
  await prisma.country.deleteMany();
  await prisma.companySettings.deleteMany();

  const az = await prisma.country.create({
    data: { name: 'Azərbaycan', code: 'AZ', slug: 'azerbaycan' }
  });
  const tr = await prisma.country.create({
    data: { name: 'Türkiyə', code: 'TR', slug: 'turkiye' }
  });

  const baku = await prisma.city.create({
    data: { name: 'Bakı', slug: 'baki', countryId: az.id }
  });
  const istanbul = await prisma.city.create({
    data: { name: 'İstanbul', slug: 'istanbul', countryId: tr.id }
  });

  const adventure = await prisma.category.create({
    data: {
      name: 'Macəra',
      slug: 'macera',
      description: 'Aktiv və macəralı turlar'
    }
  });
  const cultural = await prisma.category.create({
    data: {
      name: 'Mədəniyyət',
      slug: 'medeniyyet',
      description: 'Tarix və mədəniyyət turları'
    }
  });

  const gobustan = await prisma.destination.create({
    data: {
      name: 'Qobustan',
      slug: 'qobustan',
      description: 'Qayaüstü rəsmlər və palçıq vulkanları',
      countryId: az.id,
      cityId: baku.id,
      isActive: true
    }
  });

  const cappadocia = await prisma.destination.create({
    data: {
      name: 'Kapadokiya',
      slug: 'kapadokiya',
      description: 'Balon turları və unikal landşaft',
      countryId: tr.id,
      cityId: istanbul.id,
      isActive: true
    }
  });

  const tourBaku = await prisma.tour.create({
    data: {
      title: 'Bakı şəhər turu',
      slug: 'baki-seher-turu',
      shortDescription: 'İçərişəhər, Flame Towers və daha çox',
      description:
        'Bakının ən məşhur yerlərini peşəkar bələdçi ilə kəşf edin. Tur İçərişəhərdən başlayır.',
      basePrice: 89.0,
      durationDays: 1,
      categoryId: cultural.id,
      cityId: baku.id,
      destinationId: gobustan.id,
      isActive: true,
      isFeatured: true,
      images: {
        create: [
          {
            url: 'https://images.unsplash.com/photo-1589308078058-8d10cb2b1287',
            altText: 'Bakı',
            sortOrder: 0,
            isPrimary: true
          }
        ]
      },
      dates: {
        create: [
          {
            startDate: new Date('2026-06-01'),
            endDate: new Date('2026-06-01'),
            capacity: 20,
            reservedSeats: 0
          },
          {
            startDate: new Date('2026-07-15'),
            endDate: new Date('2026-07-15'),
            capacity: 15,
            reservedSeats: 0
          }
        ]
      }
    }
  });

  await prisma.tour.create({
    data: {
      title: 'Kapadokiya balon turu',
      slug: 'kapadokiya-balon-turu',
      shortDescription: 'Səhər balon səyahəti və vadilər',
      description: 'Kapadokiyada unikal balon təcrübəsi və yeraltı şəhərlər.',
      basePrice: 349.99,
      durationDays: 3,
      categoryId: adventure.id,
      cityId: istanbul.id,
      destinationId: cappadocia.id,
      isActive: true,
      isFeatured: true,
      images: {
        create: [
          {
            url: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b',
            altText: 'Kapadokiya',
            isPrimary: true
          }
        ]
      },
      dates: {
        create: [
          {
            startDate: new Date('2026-08-10'),
            endDate: new Date('2026-08-12'),
            capacity: 12,
            reservedSeats: 0
          }
        ]
      }
    }
  });

  await prisma.companySettings.create({
    data: {
      companyName: 'TravelHub',
      email: 'info@travelhub.az',
      phone: '+994 12 000 00 00',
      address: 'Bakı, Azərbaycan',
      websiteUrl: 'https://travelhub.az',
      aboutText: 'TravelHub — səyahət və rezervasiya platforması.',
      socialLinks: { instagram: '@travelhub', facebook: 'travelhub' }
    }
  });

  console.log('Seed completed. Sample tour id:', tourBaku.id);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });