import {BeforeInsert, Column, Entity, PrimaryColumn, PrimaryGeneratedColumn} from "typeorm";

@Entity()
export class Licence{
    @PrimaryColumn()
    folio:string
    @Column()
    patientId:string;
    @Column()
    doctorId:string;
    @Column()
    diagnosis:string
    @Column()
    startDate:Date;
    @Column()
    days: number
    @Column({default:"issued"})

    status: string
    @BeforeInsert()
    generateFolio() {
        if (!this.folio) {
            const random = Math.floor(1000 + Math.random() * 9000); // Ej: 4 dígitos
            this.folio = `L-${random}`;
        }
    }


}