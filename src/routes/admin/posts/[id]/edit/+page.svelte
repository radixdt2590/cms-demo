<script lang="ts">
  import { enhance } from "$app/forms";
  import QuillEditor from "$lib/components/QuillEditor.svelte";
  import { Button } from "$lib/components/ui/button/index.js";
  import { Input } from "$lib/components/ui/input/index.js";
  import { Textarea } from "$lib/components/ui/textarea/index.js";
  import * as Select from "$lib/components/ui/select/index.js";

  export let data;
  export let form;

  let quillEditor: QuillEditor;
  let isSubmitting = false;
  
  // Initialize status from data
  let status = data.post.status;
  
  // Function to handle status change
  function handleStatusChange(event: CustomEvent<string>) {
    const newValue = event.detail.value;
    status = newValue;
    data.post.status = newValue;
  }
</script>

<div class="px-4 py-6 sm:px-0">
  <div class="max-w-3xl mx-auto">
    <div class="mb-6">
      <h1 class="text-2xl font-semibold text-gray-900">Edit Post</h1>
      <p class="mt-1 text-sm text-gray-500">Update your blog post</p>
    </div>

    <form method="POST" use:enhance class="space-y-6">
      {#if form?.error}
        <div
          class="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded"
        >
          {form.error}
        </div>
      {/if}

      <div>
        <label for="title" class="block text-sm font-medium text-gray-700">
          Title
        </label>
        <div class="mt-1">
          <Input
            type="text"
            name="title"
            id="title"
            required
            class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
            placeholder="Enter post title"
            value={data.post.title}
          />
        </div>
      </div>

      <div class="w-full">
        <label for="status" class="block text-sm font-medium text-gray-700">
          Status
        </label>
        <div class="mt-1">
          <Select.Root
            bind:value={status}
            name="status"
            id="status"
            on:change={handleStatusChange}
			class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
          >
            <Select.Trigger class="w-[180px]">
              <Select.Value placeholder="Select status" />
            </Select.Trigger>
            <Select.Content>
              <Select.Item value="DRAFT">Draft</Select.Item>
              <Select.Item value="PUBLISHED">Published</Select.Item>
            </Select.Content>
          </Select.Root>
        </div>
      </div>

      <div>
        <label for="content" class="block text-sm font-medium text-gray-700">
          Content
        </label>
        <div class="mt-1">
          <Textarea
            name="content"
            id="content"
            rows={10}
            required
            class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
            placeholder="Write your post content here..."
            value={data.post.content}
          />
        </div>
        <p class="mt-2 text-sm text-gray-500">
          You can use HTML tags for formatting.
        </p>
      </div>

      <div class="flex justify-end space-x-3">
        <a
          href="/admin/posts"
          class="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Cancel
        </a>
        <Button
          type="submit"
          class="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Update Post
        </Button>
      </div>
    </form>
  </div>
</div>
