import { mongoose,Schema } from "mongoose";

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    departement: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      default: function () {
        return `https://api.dicebear.com/5.x/initials/svg?seed=${this.name}` // it use to generate the image
      },
    },

    role: {
      type: String,
      enum: ['TEACHER', 'STUDENT', 'ADMIN'], // ✅ adjust options as needed
      required: true,
    },
  },
  {
    timestamps: true,
  }
)

const User = mongoose.model('User', userSchema)
export {User}
