import banco from '../config/banco.js'
import Curso from "./Curso.js";
import Calendario from "./Calendario.js";

// Turno da turma. Integral: manhã e tarde (como as turmas do integrado).
// Vazio nas turmas antigas, cadastradas antes do campo existir.
export const TURNOS = ['matutino', 'vespertino', 'noturno', 'integral']

const Turma = banco.sequelize.define('turmas', {
    id:{
        type: banco.Sequelize.UUID,
        defaultValue: banco.Sequelize.UUIDV4,
        primaryKey: true,
    },
    codigo: {
        type: banco.Sequelize.STRING(50),
        allowNull: false
    },
    descricao: {
        type: banco.Sequelize.STRING(100),
        allowNull: false
    },
    turno: {
        type: banco.Sequelize.STRING(20),
        allowNull: true,
        validate: { isIn: [TURNOS] },
    },
    status:{
        type: banco.Sequelize.INTEGER,
        allowNull: false
    }
})

Turma.belongsTo(Curso, {
    foreignKey: 'curso_id',
    constraint: true,
    onDelete: 'CASCADE',
    as: 'curso',
})

Turma.belongsTo(Calendario, {
    foreignKey: 'calendario_id',
    constraint: true,
    onDelete: 'CASCADE',
    as: 'calendario',
})

export default Turma