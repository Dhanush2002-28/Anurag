export const memeCategories = [
    'sleeping',
    'late',
    'staring_food',
    'gaming',
    'bro_trust_me',
    'terrible_decision',
    'checking_balance',
    'confused'
]

export const memePlaceholders = memeCategories.map((c) => ({ id: c, label: c.replace('_', ' '), src: '' }))
