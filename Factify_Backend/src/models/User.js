import mongoose from 'mongoose';


const UserSchema = new mongoose.Schema(
{
name: {
type: String,
required: true,
trim: true,
minlength: 2,
maxlength: 60,
},
email: {
type: String,
required: true,
unique: true,
lowercase: true,
trim: true,
index: true,
},
password: {
type: String,
required: true,
minlength: 8,
select: false, // never return by default
},
avatar: { type: String, default: '' },
provider: { type: String, enum: ['credentials', 'google', 'github'], default: 'credentials' },
},
{ timestamps: true }
);


export default mongoose.model('User', UserSchema);