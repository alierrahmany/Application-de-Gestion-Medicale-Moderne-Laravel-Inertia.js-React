<?php

namespace Database\Seeders;

use App\Models\Patient;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class PatientSeeder extends Seeder
{
    public function run(): void
    {
        // Vider la table patients avant de seed
        DB::table('patients')->delete();

        $patients = [
            [
                'name' => 'Jean Dupont',
                'email' => 'jean.dupont@email.com',
                'phone' => '06 12 34 56 78',
                'address' => '123 Avenue des Champs-Élysées, 75008 Paris',
                'medical_history' => 'Hypertension traitée depuis 2015. Suivi cardiologique régulier.',
            ],
            [
                'name' => 'Marie Martin',
                'email' => 'marie.martin@email.com',
                'phone' => '07 23 45 67 89',
                'address' => '45 Rue de la République, 69001 Lyon',
                'medical_history' => 'Asthme allergique, suivi pneumologique annuel. Allergie aux acariens.',
            ],
            [
                'name' => 'Pierre Durand',
                'email' => 'pierre.durand@email.com',
                'phone' => '06 98 76 54 32',
                'address' => '78 Boulevard Saint-Germain, 13006 Marseille',
                'medical_history' => 'Diabète type 2, régime et metformine 500mg 2x/jour. Bilan trimestriel.',
            ],
            [
                'name' => 'Sophie Lambert',
                'email' => 'sophie.lambert@email.com',
                'phone' => '06 11 22 33 44',
                'address' => '22 Rue du Commerce, 33000 Bordeaux',
                'medical_history' => null,
            ],
            [
                'name' => 'Mohammed Alami',
                'email' => 'mohammed.alami@email.com',
                'phone' => '07 55 66 77 88',
                'address' => '15 Place Bellecour, 69002 Lyon',
                'medical_history' => 'Allergie aux anti-inflammatoires non stéroïdiens. Pas d\'autres antécédents.',
            ],
            [
                'name' => 'Isabelle Petit',
                'email' => 'isabelle.petit@email.com',
                'phone' => '06 44 55 66 77',
                'address' => '89 Rue de Rivoli, 75001 Paris',
                'medical_history' => 'Migraines chroniques sous traitement préventif. Suivi neurologique.',
            ],
            [
                'name' => 'Thomas Moreau',
                'email' => 'thomas.moreau@email.com',
                'phone' => '07 88 99 00 11',
                'address' => '34 Cours de la Liberté, 69003 Lyon',
                'medical_history' => 'Antécédent d\'appendicectomie en 2010. Dyslipidémie traitée.',
            ],
            [
                'name' => 'Nathalie Roux',
                'email' => 'nathalie.roux@email.com',
                'phone' => '06 33 44 55 66',
                'address' => '56 Quai des Chartrons, 33000 Bordeaux',
                'medical_history' => null,
            ],
            [
                'name' => 'David Leroy',
                'email' => 'david.leroy@email.com',
                'phone' => '07 12 34 56 78',
                'address' => '12 Avenue Foch, 75016 Paris',
                'medical_history' => 'Hypertension artérielle. Traitement par IEC. Surveillance tensionnelle.',
            ],
            [
                'name' => 'Catherine Blanc',
                'email' => 'catherine.blanc@email.com',
                'phone' => '06 99 88 77 66',
                'address' => '67 Rue de la Paix, 31000 Toulouse',
                'medical_history' => 'Hypothyroïdie sous Levothyrox. Bilan annuel TSH.',
            ],
        ];

        foreach ($patients as $patient) {
            Patient::create($patient);
        }

        $this->command->info(count($patients) . ' patients créés avec succès!');
    }
}